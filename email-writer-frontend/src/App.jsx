import { Box, Container, TextField, Typography, FormControl, InputLabel, Select, MenuItem, Button, CircularProgress } from '@mui/material';
import { useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {

  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedReply, setgeneratedReply] = useState('');
  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:8090/api/email/generate", {
        emailContent,
        tone
      });
      setgeneratedReply(typeof response.data === 'string' ?
        response.data : JSON.stringify(response.data)
      )
    } catch (error) {
      
    } finally{
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant='h3' component="h1" gutterBottom>
        Email Reply Generator
      </Typography>

      <Box sx={{ mt: 3 }}>
        <TextField
          fullWidth
          multiline
          rows={6}
          variant='outlined'
          label='Original Email Content'
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
        />
      </Box>

      <FormControl fullWidth sx={{ mt: 3 }}>
        <InputLabel id="tone-label">Tone</InputLabel>
        <Select
          labelId="tone-label"
          id="tone-select"
          value={tone}
          label="Tone"
          onChange={(e) => setTone(e.target.value)}
        >
          <MenuItem value="formal">Formal</MenuItem>
          <MenuItem value="friendly">Friendly</MenuItem>
          <MenuItem value="professional">Professional</MenuItem>
        </Select>
      </FormControl>
      <Button
        variant="contained"
        sx={{ mt: 3 }}
        onClick={handleSubmit}
        disabled={!emailContent || loading}>
        {loading ? <CircularProgress size={24} /> : "Generate Reply"}
      </Button>
      <Box sx={{ mt: 3 }}>
        <TextField
          fullWidth
          multiline
          rows={6}
          variant='outlined'
          value={generatedReply || ''}
          inputProps={{ readOnly: true }}
          sx={{ mb: 2 }}

        />
        <Button variant='outlined'
          onClick={() => navigator.clipboard.write(generatedReply)}
        >
          Copy to Clipboard
        </Button>
      </Box>

    </Container>
  )
}

export default App;