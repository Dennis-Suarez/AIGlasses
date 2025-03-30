import torch
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor, pipeline
import librosa

device = "cuda:0" if torch.cuda.is_available() else "cpu"
torch_dtype = torch.float16 if torch.cuda.is_available() else torch.float32

model_id = "openai/whisper-large-v3-turbo"

model = AutoModelForSpeechSeq2Seq.from_pretrained(
    model_id, torch_dtype=torch_dtype, low_cpu_mem_usage=True, use_safetensors=True
)
model.to(device)

processor = AutoProcessor.from_pretrained(model_id)

pipe = pipeline(
    "automatic-speech-recognition",
    model=model,
    tokenizer=processor.tokenizer,
    feature_extractor=processor.feature_extractor,
    torch_dtype=torch_dtype,
    device=device,
)

# Load your own mp3 file using librosa
audio_file_path = "test.mp3"  # Replace this with the actual path to your mp3 file
audio_input, sampling_rate = librosa.load(audio_file_path, sr=None)

# Prepare audio input dictionary
audio_input_dict = {
    "raw": audio_input,
    "sampling_rate": sampling_rate
}

# Force English transcription using decoder prompt IDs
forced_decoder_ids = processor.get_decoder_prompt_ids(language="en", task="transcribe")

# Run the pipeline with forced language tokens
result = pipe(audio_input_dict, return_timestamps=True, generate_kwargs={"forced_decoder_ids": forced_decoder_ids})
print(result["text"])
