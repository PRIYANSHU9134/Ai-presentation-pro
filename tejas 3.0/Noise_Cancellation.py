import io
from pydub import AudioSegment
from pydub.effects import normalize 
from pydub.silence import detect_nonsilent

def reduce_noise(audio_data, noise_sample_duration=2):
    """
    Reduces background noise from an in-memory audio stream.
    
    Parameters:
    - audio_data: Raw audio data in bytes format.
    - noise_sample_duration: Duration in seconds for the noise sample (default is 2 seconds).
    
    Returns:
    - Cleaned audio as a byte stream.
    """
    # Load audio into a Pydub segment
    audio_segment = AudioSegment.from_file(io.BytesIO(audio_data), format="wav")

    # Assume the first noise_sample_duration seconds are noise
    noise_sample = audio_segment[:noise_sample_duration * 1000]

    # Reduce noise using noise sampling
    nonsilent_ranges = detect_nonsilent(audio_segment, min_silence_len=1000, silence_thresh=noise_sample.dBFS - 16)
    if nonsilent_ranges:
        # Extract nonsilent part of the audio (voice)
        start, end = nonsilent_ranges[0]
        audio_segment = audio_segment[start:end]

    # Normalize volume
    cleaned_audio = normalize(audio_segment)

    # Export cleaned audio to a byte stream
    byte_stream = io.BytesIO()
    cleaned_audio.export(byte_stream, format="wav")
    byte_stream.seek(0)
    return byte_stream.read()