"""Convert local chat attachments to document text, transcripts, or vision frames."""
import base64
import io
import json
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree

MAX_TEXT = 15000


def docx_text(data):
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        part = archive.getinfo("word/document.xml")
        if part.file_size > 4_000_000:
            raise ValueError("Document is too large.")
        root = ElementTree.fromstring(archive.read(part))
    ns = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
    return "\n".join(
        "".join(t.text or "" for t in p.findall(".//w:t", ns))
        for p in root.findall(".//w:p", ns)
    ).strip()


def jpeg(image):
    from PIL import ImageOps
    image = ImageOps.exif_transpose(image)
    image.thumbnail((900, 900))
    output = io.BytesIO()
    image.convert("RGB").save(output, "JPEG", quality=77)
    return base64.b64encode(output.getvalue()).decode("ascii")


def convert(ext, data):
    if ext == ".docx":
        return {"text": docx_text(data)}
    if ext in {".jpg", ".jpeg", ".png", ".webp", ".gif"}:
        from PIL import Image
        with Image.open(io.BytesIO(data)) as image:
            if image.width * image.height > 30_000_000:
                raise ValueError("Choose an image under 30 megapixels.")
            return {"text": "Attached image.", "images": [jpeg(image)]}

    import av
    images = []
    with av.open(io.BytesIO(data)) as clip:
        if not clip.duration or clip.duration > 180 * av.time_base:
            raise ValueError("Choose a clip with a known duration of up to three minutes.")
        duration = clip.duration / av.time_base
        has_audio = bool(clip.streams.audio)
        if clip.streams.video:
            for fraction in (0.1, 0.5, 0.9):
                target = duration * fraction
                clip.seek(int(target * av.time_base))
                for frame in clip.decode(video=0):
                    if frame.time is None or frame.time >= target:
                        images.append(jpeg(frame.to_image()))
                        break
    text = "Sampled video frames in chronological order." if images else ""
    if has_audio:
        from faster_whisper import WhisperModel
        cache = Path(__file__).resolve().parents[1] / "node_modules/.cache/oblivion-speech"
        local = cache / "tiny-local"
        model = WhisperModel(str(local) if (local / "model.bin").exists() else "tiny", device="cpu", compute_type="int8", download_root=str(cache))
        import numpy as np
        chunks = []
        samples = 0
        with av.open(io.BytesIO(data)) as source:
            resampler = av.AudioResampler(format="flt", layout="mono", rate=16000)
            for frame in source.decode(audio=0):
                for mono in resampler.resample(frame):
                    samples += mono.samples
                    if samples > 180 * 16000:
                        raise ValueError("Choose a clip of up to three minutes.")
                    chunks.append(mono.to_ndarray().flatten())
            chunks.extend(m.to_ndarray().flatten() for m in resampler.resample(None))
        if not chunks:
            raise ValueError("The audio track is empty.")
        segments, _ = model.transcribe(np.concatenate(chunks), beam_size=1, vad_filter=True)
        transcript = " ".join(segment.text.strip() for segment in segments).strip()
        text += "\nTranscript: " + (transcript or "(No speech detected.)")
    return {"text": text.strip(), "images": images}


if __name__ == "__main__":
    try:
        result = convert(sys.argv[1], sys.stdin.buffer.read())
        if not result["text"]:
            raise ValueError("No readable content in this file.")
        if len(result["text"]) > MAX_TEXT:
            raise ValueError("Choose an excerpt under 15,000 characters.")
        print(json.dumps(result))
    except Exception as exc:
        print(json.dumps({"error": str(exc) if type(exc) is ValueError else "Could not process this file. Check the format and local media dependencies."}))



