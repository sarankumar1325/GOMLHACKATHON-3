'use client';

import React, { useState, useCallback } from 'react';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
  onBack: () => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, onBack }) => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Simulate processing
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
      }, 2000);
    }
  };

  const handleGenerateReport = () => {
    if (uploadedFile) {
      onFileUpload(uploadedFile);
    }
  };

  return (
    <div className="bg-gray-800 p-8 rounded-lg max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded transition-colors"
          onClick={onBack}
        >
          ← Back
        </button>
        
        <h1 className="text-2xl font-bold text-white">
          Upload UPI Transaction Data
        </h1>
        
        <div className="w-20" /> {/* Spacer */}
      </div>

      {!uploadedFile ? (
        /* File Upload Zone */
        <div className="border-2 border-dashed border-gray-600 rounded-2xl p-12 text-center">
          <div className="text-6xl mb-6">📤</div>
          
          <h3 className="text-xl font-semibold mb-4 text-white">
            Drag & drop your UPI data
          </h3>
          
          <p className="text-gray-400 mb-6">
            Support for CSV and XLSX files up to 50MB
          </p>
          
          <input
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={handleFileChange}
            className="hidden"
            id="file-input"
          />
          <label
            htmlFor="file-input"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 font-semibold text-white rounded cursor-pointer transition-colors inline-block"
          >
            Choose File
          </label>
          
          {/* Supported formats */}
          <div className="mt-8 flex justify-center space-x-4">
            {['CSV', 'XLSX', 'XLS'].map((format) => (
              <div key={format} className="bg-gray-700 px-3 py-1 text-sm font-mono text-gray-300 rounded">
                {format}
              </div>
            ))}
          </div>
        </div>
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