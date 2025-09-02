# YouTube to MP3/MP4 Converter

A modern web application that allows users to convert YouTube videos to MP3 or MP4 format. Built with React, Express.js, and Node.js.

## Features

- Convert YouTube videos to MP3 (audio) or MP4 (video) format
- Modern and responsive Material-UI interface
- Server-side video processing
- Support for videos up to 90 minutes in length
- Error handling and progress indication
- Free to use

## Prerequisites

- Node.js (v18 or higher)
- npm (Node Package Manager)
- ffmpeg (for audio/video processing)

## Project Structure

```
y2mp3/
├── src/                    # Frontend source files
│   ├── App.jsx            # Main React component
│   ├── App.css            # Styles
│   └── main.jsx           # Entry point
├── server/                 # Backend source files
│   ├── services/          # Business logic
│   │   ├── youtube.js     # YouTube API integration
│   │   └── converter.js   # Format conversion logic
│   ├── middleware/        # Express middleware
│   │   ├── rateLimit.js   # Rate limiting
│   │   └── error.js       # Error handling
│   └── routes/            # API routes
│       └── convert.js     # Conversion endpoints
├── server.js              # Express server entry point
├── package.json           # Dependencies and scripts
└── README.md             # Documentation
```

## Installation

1. Clone the repository:
```bash
git clone [repository-url]
cd y2mp3
```

2. Install dependencies:
```bash
npm install
```

3. Install ffmpeg (if not already installed):
   - Windows: Use chocolatey: `choco install ffmpeg`
   - Mac: Use homebrew: `brew install ffmpeg`
   - Linux: `sudo apt-get install ffmpeg`

## Development Setup

1. Start the backend server:
```bash
npm run server
```

2. In a new terminal, start the frontend development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually http://localhost:5173)

## Backend Implementation Todo List

1. Server Setup
   - [x] Initialize Express.js server
   - [x] Configure CORS and middleware
   - [ ] Set up proper ES modules configuration
   - [ ] Implement basic error handling

2. YouTube Integration
   - [ ] Set up YouTube API client
   - [ ] Implement video info fetching
   - [ ] Add URL validation
   - [ ] Handle age-restricted videos

3. Download Service
   - [ ] Create download queue system
   - [ ] Implement progress tracking
   - [ ] Add cleanup for temporary files
   - [ ] Handle connection interruptions

4. Format Conversion
   - [ ] Implement MP3 conversion
   - [ ] Implement MP4 conversion
   - [ ] Add quality selection options
   - [ ] Optimize conversion settings

5. Security & Performance
   - [ ] Add rate limiting
   - [ ] Implement request validation
   - [ ] Add security headers
   - [ ] Optimize memory usage

6. Testing & Documentation
   - [ ] Write unit tests
   - [ ] Add integration tests
   - [ ] Document API endpoints
   - [ ] Create deployment guide

## API Endpoints

### POST /api/convert
Converts a YouTube video to the specified format.

Request body:
```json
{
  "url": "https://youtube.com/watch?v=...",
  "format": "mp3" // or "mp4"
}
```

Response:
- 200: Video file stream
- 400: Invalid request
- 500: Server error

## Error Handling

The backend implements comprehensive error handling for:
- Invalid YouTube URLs
- Videos longer than 90 minutes
- Age-restricted content
- Network issues
- Conversion failures

## Rate Limiting

To prevent abuse, the API implements rate limiting:
- 10 requests per minute per IP
- 50 requests per hour per IP
- Maximum video length: 90 minutes

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [ytdl-core](https://github.com/fent/node-ytdl-core) for YouTube download functionality
- [ffmpeg](https://ffmpeg.org/) for media processing
- [Material-UI](https://mui.com/) for the frontend components