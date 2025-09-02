import { useState } from 'react';
import { Container, Box, TextField, Button, Select, MenuItem, Typography, CircularProgress, Alert } from '@mui/material';
import './App.css';

function App() {
  const [url, setUrl] = useState('');
  const [format, setFormat] = useState('mp3');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = async () => {
    if (!url) {
      setError('Please enter a YouTube URL');
      return;
    }

    // Basic URL validation
    if (!url.match(/^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)/)) {
      setError('Please enter a valid YouTube URL');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // First test if the server is accessible
      try {
        const testResponse = await fetch('http://localhost:3001/test', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (!testResponse.ok) {
          throw new Error('Server is not responding');
        }
      } catch (err) {
        throw new Error('Cannot connect to server. Please make sure the server is running.');
      }

      // Proceed with conversion
      const response = await fetch('http://localhost:3001/api/convert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url, format }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Conversion failed');
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `download.${format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      setError(err.message || 'Failed to convert video. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom>
          YouTube to MP3/MP4 Converter
        </Typography>
        
        <Typography variant="body1" sx={{ mb: 4 }}>
          Convert your favorite YouTube videos to MP3 or MP4 format
        </Typography>

        <Box sx={{ width: '100%', maxWidth: 600 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          <TextField
            fullWidth
            label="YouTube URL"
            variant="outlined"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            error={!!error}
            sx={{ mb: 2 }}
          />

          <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
            <Select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              sx={{ width: 120 }}
            >
              <MenuItem value="mp3">MP3</MenuItem>
              <MenuItem value="mp4">MP4</MenuItem>
            </Select>

            <Button
              variant="contained"
              onClick={handleConvert}
              disabled={loading}
              sx={{ flexGrow: 1 }}
            >
              {loading ? (
                <>
                  <CircularProgress size={24} sx={{ mr: 1 }} />
                  Converting...
                </>
              ) : (
                'Convert'
              )}
            </Button>
          </Box>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 4, textAlign: 'center' }}>
          This converter is free to use and works with YouTube videos up to 90 minutes in length.
        </Typography>
      </Box>
    </Container>
  );
}

export default App;