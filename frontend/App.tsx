import React, { useState } from 'react';
import {
  Alert,
  Button,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import DocumentPicker, {
  DocumentPickerResponse,
} from 'react-native-document-picker';
import axios from 'axios';

// For Android emulator, the backend running on localhost is available at 10.0.2.2
// For iOS simulator, it's localhost or 127.0.0.1
const API_URL = Platform.OS === 'ios' ? 'http://localhost:3000' : 'http://10.0.2.2:3000';

interface ServerResponse {
  downloadLink?: string;
  confidenceScore?: number;
  warnings?: string[];
  message?: string;
  error?: string;
}

function App(): React.JSX.Element {
  const [selectedFile, setSelectedFile] =
    useState<DocumentPickerResponse | null>(null);
  const [serverResponse, setServerResponse] = useState<ServerResponse | null>(
    null,
  );

  const handleFilePick = async () => {
    try {
      const res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.images, DocumentPicker.types.allFiles],
      });
      setSelectedFile(res);
      setServerResponse(null); // Reset server response when a new file is picked
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        Alert.alert('Error', 'An unknown error occurred while picking the file.');
      }
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      Alert.alert('No file selected', 'Please select a blueprint file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('blueprint', {
      uri: selectedFile.uri,
      type: selectedFile.type,
      name: selectedFile.name,
    });

    try {
      const response = await axios.post(`${API_URL}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setServerResponse(response.data);
    } catch (error) {
       let errorMessage = 'An unexpected error occurred.';
       if (axios.isAxiosError(error)) {
         if (error.response) {
           // The request was made and the server responded with a status code
           // that falls out of the range of 2xx
           errorMessage = `Server Error: ${error.response.status} - ${error.response.data?.error || 'Something went wrong'}`;
         } else if (error.request) {
           // The request was made but no response was received
           errorMessage = 'Network Error: Could not connect to the server. Is it running?';
         } else {
           // Something happened in setting up the request that triggered an Error
           errorMessage = `Request Error: ${error.message}`;
         }
       }
       setServerResponse({ error: errorMessage });
       Alert.alert('Upload Failed', errorMessage);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AR Blueprint Converter</Text>

      <Button title="Select Blueprint File" onPress={handleFilePick} />

      {selectedFile && (
        <View style={styles.fileInfo}>
          <Text>Selected File: {selectedFile.name}</Text>
          <Button title="Upload and Convert" onPress={handleUpload} />
        </View>
      )}

      {serverResponse && (
        <View style={styles.responseContainer}>
          <Text style={styles.responseTitle}>Server Response:</Text>
          {serverResponse.message && <Text>{serverResponse.message}</Text>}
          {serverResponse.downloadLink && <Text>Download Link: {serverResponse.downloadLink}</Text>}
          {serverResponse.confidenceScore && <Text>Confidence: {serverResponse.confidenceScore * 100}%</Text>}
          {serverResponse.warnings && serverResponse.warnings.length > 0 && (
            <View>
              <Text>Warnings:</Text>
              {serverResponse.warnings.map((warning, index) => (
                <Text key={index}>- {warning}</Text>
              ))}
            </View>
          )}
           {serverResponse.error && <Text style={styles.errorText}>Error: {serverResponse.error}</Text>}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  fileInfo: {
    marginTop: 20,
    alignItems: 'center',
  },
  responseContainer: {
    marginTop: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    width: '100%',
  },
  responseTitle: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  errorText: {
    color: 'red',
  }
});

export default App;
