import express from 'express';
import cors from 'cors';
import ytdl from 'ytdl-core';

const app = express();
const port = 3001;

// Configure CORS to allow requests from our frontend
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'], // Allow both potential frontend ports
  methods: ['GET', 'POST'],
  credentials: true,
  optionsSuccessStatus: 200
}));

app.use(express.json());

// Test endpoint to verify server is running
app.get('/test', (req, res) => {
  res.json({ message: 'Server is running' });
});

app.post('/api/convert', async (req, res) => {
  try {
    const { url, format } = req.body;
    console.log('Received request:', { url, format });

    if (!ytdl.validateURL(url)) {
      console.log('Invalid URL:', url);
      return res.status(400).json({ error: 'Invalid YouTube URL' });
    }

    console.log('Getting video info...');
    const info = await ytdl.getInfo(url);
    const videoLength = parseInt(info.videoDetails.lengthSeconds);
    console.log('Video length:', videoLength, 'seconds');

    // Check if video is longer than 90 minutes
    if (videoLength > 5400) {
      return res.status(400).json({ error: 'Video is longer than 90 minutes' });
    }

    // Set appropriate headers before starting the stream
    res.header('Content-Disposition', `attachment; filename="download.${format}"`);
    res.header('Content-Type', format === 'mp3' ? 'audio/mpeg' : 'video/mp4');

    console.log('Starting download stream...');
    const stream = format === 'mp3' 
      ? ytdl(url, {
          filter: 'audioonly',
          quality: 'highestaudio',
        })
      : ytdl(url, {
          filter: format => format.container === 'mp4',
          quality: 'highest',
        });

    // Handle stream errors
    stream.on('error', (err) => {
      console.error('Stream error:', err);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Failed to process video stream' });
      }
    });

    // Handle successful completion
    stream.on('end', () => {
      console.log('Download completed successfully');
    });

    stream.pipe(res);
  } catch (error) {
    console.error('Conversion error:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to convert video' });
    }
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  if (!res.headersSent) {
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});