let mediaRecorder;
let audioChunks = [];

const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const audio = document.getElementById("audio");
const downloadLink = document.getElementById("downloadLink");

startButton.addEventListener("click", async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

  mediaRecorder = new MediaRecorder(stream);

  mediaRecorder.ondataavailable = (event) => {
    audioChunks.push(event.data);
  };

  mediaRecorder.onstop = async () => {
    const audioBlob = new Blob(audioChunks, { type: "audio/wav" });
    const audioUrl = URL.createObjectURL(audioBlob);
    audio.src = audioUrl;

    // Convert the WAV to MP3
    const mp3Data = await convertWavToMp3(audioBlob);

    // Create MP3 download link
    const mp3Blob = new Blob([mp3Data], { type: 'audio/mp3' });
    const mp3Url = URL.createObjectURL(mp3Blob);
    downloadLink.href = mp3Url;
    downloadLink.download = 'recording.mp3';
    downloadLink.style.display = 'block'; // Show the download link
  };

  mediaRecorder.start();
  startButton.disabled = true;
  stopButton.disabled = false;
});

stopButton.addEventListener("click", () => {
  mediaRecorder.stop();
  startButton.disabled = false;
  stopButton.disabled = true;
});

// Function to convert WAV Blob to MP3 using libmp3lame.js
async function convertWavToMp3(wavBlob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (event) => {
      const wavData = event.target.result;
      const mp3 = new lamejs.Mp3Encoder(1, 44100, 128); // Mono, 44.1kHz, 128 kbps
      const samples = new Int16Array(wavData);
      const mp3Data = mp3.encodeBuffer(samples);
      resolve(mp3Data);
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(wavBlob);
  });
}
