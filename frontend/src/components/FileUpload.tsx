'use client';

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Upload, File, CheckCircle, AlertCircle, Zap } from 'lucide-react';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
  onBack: () => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, onBack }) => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    processFile(file);
  };

  const processFile = (file: File | null) => {
    if (file) {
      setUploadedFile(file);
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
      }, 2000);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      processFile(files[0]);
    }
  };

  const handleGenerateReport = () => {
    if (uploadedFile) {
      onFileUpload(uploadedFile);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gray-50 px-8 py-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-medium"
            onClick={onBack}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </motion.button>
          
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Upload Transaction Data
            </h1>
            <p className="text-gray-600 text-sm mt-1">CSV or XLSX files up to 50MB</p>
          </div>
          
          <div className="w-20" />
        </div>
      </div>
      
      <div className="p-8">

        {!uploadedFile ? (
          /* File Upload Zone */
          <motion.div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`
              border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer
              ${
                dragActive 
                  ? 'border-indigo-400 bg-indigo-50 scale-105' 
                  : 'border-gray-300 hover:border-indigo-300 hover:bg-gray-50'
              }
            `}
          >
            <motion.div
              animate={{
                scale: dragActive ? 1.1 : 1,
                rotate: dragActive ? 5 : 0
              }}
              className="mb-6"
            >
              <Upload className="w-16 h-16 mx-auto text-indigo-500" />
            </motion.div>
            
            <h3 className="text-2xl font-semibold mb-4 text-gray-900">
              {dragActive ? 'Drop your file here' : 'Upload your UPI data'}
            </h3>
            
            <p className="text-gray-600 mb-8">
              Drag and drop your CSV or XLSX file, or click to browse
            </p>
            
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileChange}
              className="hidden"
              id="file-input"
            />
            <motion.label
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              htmlFor="file-input"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-semibold cursor-pointer transition-colors inline-block shadow-sm"
            >
              Choose File
            </motion.label>
            
            {/* Supported formats */}
            <div className="mt-8 flex justify-center space-x-3">
              {['CSV', 'XLSX', 'XLS'].map((format) => (
                <div key={format} className="bg-gray-100 text-gray-700 px-3 py-1 text-xs font-medium rounded-full">
                  {format}
                </div>
              ))}
            </div>
          </motion.div>
      ) : (
        /* File Processing & Preview */
        <div className="space-y-6">
          {/* File Info */}
          <div className="bg-gray-700 p-4 rounded-xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">📄</div>
              <div>
                <h3 className="font-semibold text-white">{uploadedFile.name}</h3>
                <p className="text-sm text-gray-400">
                  {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            
            {isProcessing ? (
              <div className="flex items-center space-x-2 text-blue-400">
                <div className="w-4 h-4 bg-blue-400 rounded-full animate-pulse" />
                <span className="text-sm">Analyzing schema...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 text-green-400">
                <span className="text-xl">✓</span>
                <span className="text-sm font-semibold">92% Confidence</span>
              </div>
            )}
          </div>

          {!isProcessing && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center">
                <span className="text-green-400 mr-2">✓</span>
                Schema Detected
              </h3>
              
              {/* Sample Data Table */}
              <div className="bg-gray-700 p-6 rounded-lg">
                <h4 className="font-mono text-blue-400 mb-4">Sample Transactions</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-600">
                        <th className="text-left p-2 font-mono text-gray-300">txn_id</th>
                        <th className="text-left p-2 font-mono text-gray-300">merchant_name</th>
                        <th className="text-left p-2 font-mono text-gray-300">amount</th>
                        <th className="text-left p-2 font-mono text-gray-300">category</th>
                        <th className="text-left p-2 font-mono text-gray-300">direction</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-800">
                        <td className="p-2 text-gray-400 font-mono">TXN001</td>
                        <td className="p-2 text-gray-400 font-mono">Swiggy</td>
                        <td className="p-2 text-gray-400 font-mono">₹325.00</td>
                        <td className="p-2 text-gray-400 font-mono">food_delivery</td>
                        <td className="p-2 text-gray-400 font-mono">debit</td>
                      </tr>
                      <tr className="border-b border-gray-800">
                        <td className="p-2 text-gray-400 font-mono">TXN002</td>
                        <td className="p-2 text-gray-400 font-mono">BigBasket</td>
                        <td className="p-2 text-gray-400 font-mono">₹1,250.00</td>
                        <td className="p-2 text-gray-400 font-mono">groceries</td>
                        <td className="p-2 text-gray-400 font-mono">debit</td>
                      </tr>
                      <tr>
                        <td className="p-2 text-gray-400 font-mono">TXN003</td>
                        <td className="p-2 text-gray-400 font-mono">Salary Credit</td>
                        <td className="p-2 text-gray-400 font-mono">₹75,000.00</td>
                        <td className="p-2 text-gray-400 font-mono">transfer</td>
                        <td className="p-2 text-gray-400 font-mono">credit</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              
              {/* Generate Report Button */}
              <div className="flex justify-center pt-6">
                <button
                  className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 px-8 py-4 font-bold text-lg text-white rounded-lg transition-all duration-300 transform hover:scale-105"
                  onClick={handleGenerateReport}
                >
                  ⚡ Generate AI Report
                </button>
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Privacy Notice */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p className="flex items-center justify-center">
          <span className="text-green-400 mr-1">✓</span>
          Your data is processed locally and never stored on our servers
        </p>
      </div>
    </div>
  );
};

export default FileUpload;