import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import { router } from 'expo-router';

type ReportType = 'audiogram' | 'hearing-test' | 'medical-report' | 'other';

interface UploadedFile {
  id: string;
  name: string;
  type: ReportType;
  size: string;
  date: string;
}

export default function ReportUploadScreen() {
  const [selectedType, setSelectedType] = useState<ReportType>('audiogram');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const reportTypes = [
    { id: 'audiogram', label: 'Audiogram'  },
    { id: 'hearing-test', label: 'Hearing Test'  },
    { id: 'medical-report', label: 'Medical Report' },
    { id: 'other', label: 'Other' },
  ];

  const handleFileUpload = () => {
    setIsUploading(true);
    
    // Simulate file upload
    setTimeout(() => {
      const newFile: UploadedFile = {
        id: Date.now().toString(),
        name: `${selectedType}-report-${Date.now()}.pdf`,
        type: selectedType,
        size: '2.4 MB',
        date: new Date().toLocaleDateString(),
      };
      
      setUploadedFiles(prev => [newFile, ...prev]);
      setIsUploading(false);
      Alert.alert('Success', 'Report uploaded successfully!');
    }, 2000);
  };

  const handleDeleteFile = (fileId: string) => {
    Alert.alert(
      'Delete Report',
      'Are you sure you want to delete this report?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
          },
        },
      ]
    );
  };

  const getTypeIcon = (type: ReportType) => {
    const typeData = reportTypes.find(t => t.id === type);
    return typeData?.icon || '📄';
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContainer}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Upload Reports</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Upload Section */}
      <View style={styles.uploadCard}>
        <View style={styles.uploadIcon}>
          <Text style={styles.uploadIconText}>📤</Text>
        </View>
        
        <Text style={styles.uploadTitle}>Upload Your Reports</Text>
        <Text style={styles.uploadSubtitle}>
          Share your hearing test results and medical reports with your audiologist
        </Text>

        {/* Report Type Selection */}
        <View style={styles.typeSection}>
          <Text style={styles.sectionTitle}>Report Type</Text>
          <View style={styles.typeGrid}>
            {reportTypes.map((type) => (
              <Pressable
                key={type.id}
                style={[
                  styles.typeButton,
                  selectedType === type.id && styles.typeButtonActive,
                ]}
                onPress={() => setSelectedType(type.id as ReportType)}
              >
                <Text style={styles.typeIcon}>{type.icon}</Text>
                <Text
                  style={[
                    styles.typeLabel,
                    selectedType === type.id && styles.typeLabelActive,
                  ]}
                >
                  {type.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Upload Button */}
        <Pressable
          onPress={handleFileUpload}
          style={[styles.uploadButton, isUploading && styles.uploadButtonDisabled]}
          disabled={isUploading}
        >
          <Text style={styles.uploadButtonText}>
            {isUploading ? 'Uploading...' : 'Choose File & Upload'}
          </Text>
        </Pressable>

        <Text style={styles.supportedFormats}>
          Supported formats: PDF, JPG, PNG (Max 10MB)
        </Text>
      </View>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <View style={styles.filesCard}>
          <Text style={styles.filesTitle}>Uploaded Reports ({uploadedFiles.length})</Text>
          
          {uploadedFiles.map((file) => (
            <View key={file.id} style={styles.fileItem}>
              <View style={styles.fileInfo}>
                <Text style={styles.fileIcon}>{getTypeIcon(file.type)}</Text>
                <View style={styles.fileDetails}>
                  <Text style={styles.fileName}>{file.name}</Text>
                  <Text style={styles.fileMetadata}>
                    {file.size} • {file.date}
                  </Text>
                </View>
              </View>
              
              <View style={styles.fileActions}>
                <Pressable
                  onPress={() => Alert.alert('View', 'File viewing will be implemented')}
                  style={styles.actionButton}
                >
                  <Text style={styles.actionText}>View</Text>
                </Pressable>
                <Pressable
                  onPress={() => handleDeleteFile(file.id)}
                  style={[styles.actionButton, styles.deleteButton]}
                >
                  <Text style={[styles.actionText, styles.deleteText]}>Delete</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Instructions */}
      <View style={styles.instructionsCard}>
        <Text style={styles.instructionsTitle}> Upload Guidelines</Text>
        <View style={styles.instructionsList}>
          <Text style={styles.instructionItem}>• Ensure reports are clear and readable</Text>
          <Text style={styles.instructionItem}>• Include your name and date on documents</Text>
          <Text style={styles.instructionItem}>• Upload the most recent test results</Text>
          <Text style={styles.instructionItem}>• Your audiologist will review within 24-48 hours</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6fb',
  },
  scrollContainer: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  backText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
  },
  placeholder: {
    width: 60,
  },
  uploadCard: {
    backgroundColor: '#ffffff',
    margin: 20,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  uploadIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  uploadIconText: {
    fontSize: 32,
  },
  uploadTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  uploadSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
  },
  typeSection: {
    width: '100%',
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  typeButton: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#dbeafe',
    borderColor: '#2563eb',
  },
  typeIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  typeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  typeLabelActive: {
    color: '#2563eb',
  },
  uploadButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  uploadButtonDisabled: {
    opacity: 0.7,
  },
  uploadButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  supportedFormats: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
  },
  filesCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  filesTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  fileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  fileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  fileIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  fileDetails: {
    flex: 1,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  fileMetadata: {
    fontSize: 12,
    color: '#9ca3af',
  },
  fileActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  deleteButton: {
    borderColor: '#fecaca',
    backgroundColor: '#fef2f2',
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },
  deleteText: {
    color: '#dc2626',
  },
  instructionsCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  instructionsList: {
    gap: 8,
  },
  instructionItem: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
});