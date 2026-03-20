import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import {
  FileText, Upload, Folder, Search, Trash2,
  File, FileCode, Image, MoreVertical, Plus,
  BookOpen, Database, Check, X, FolderPlus
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const INITIAL_DOCS = [
  { id: 1, name: 'Employee Handbook 2024.pdf', type: 'pdf', size: '2.4 MB', category: 'HR', uploaded: '2024-02-15' },
  { id: 2, name: 'IT Security Guidelines.docx', type: 'doc', size: '890 KB', category: 'IT', uploaded: '2024-02-10' },
  { id: 3, name: 'PTO Policy.pdf', type: 'pdf', size: '340 KB', category: 'HR', uploaded: '2024-01-22' },
  { id: 4, name: 'Expense Report Template.xlsx', type: 'excel', size: '125 KB', category: 'Finance', uploaded: '2024-01-18' },
  { id: 5, name: 'Onboarding Checklist.pdf', type: 'pdf', size: '560 KB', category: 'HR', uploaded: '2024-01-10' },
  { id: 6, name: 'VPN Setup Guide.pdf', type: 'pdf', size: '1.2 MB', category: 'IT', uploaded: '2024-01-05' },
]

const CATEGORIES = ['All', 'HR', 'IT', 'Finance', 'Operations', 'Legal']

const getFileIcon = (type) => {
  switch (type) {
    case 'pdf': return <FileText size={20} className="text-red-400" />
    case 'doc': return <FileText size={20} className="text-blue-400" />
    case 'excel': return <FileCode size={20} className="text-green-400" />
    case 'image': return <Image size={20} className="text-purple-400" />
    default: return <File size={20} className="text-gray-400" />
  }
}

export default function KnowledgeBase() {
  const [documents, setDocuments] = useState(INITIAL_DOCS)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [uploading, setUploading] = useState(false)

  const onDrop = useCallback((acceptedFiles) => {
    setUploading(true)

    // Simulate upload
    setTimeout(() => {
      const newDocs = acceptedFiles.map((file, index) => ({
        id: Date.now() + index,
        name: file.name,
        type: file.name.split('.').pop(),
        size: `${(file.size / 1024).toFixed(0)} KB`,
        category: 'Uncategorized',
        uploaded: new Date().toISOString().split('T')[0],
      }))

      setDocuments(prev => [...newDocs, ...prev])
      setUploading(false)
    }, 1500)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/plain': ['.txt'],
      'text/markdown': ['.md'],
    }
  })

  const deleteDocument = (id) => {
    setDocuments(prev => prev.filter(d => d.id !== id))
  }

  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Knowledge Base</h1>
          <p className="text-gray-400">Upload documents for your AI agents to reference</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 rounded-lg text-sm">
            <Database size={16} className="text-blue-400" />
            <span>{documents.length} documents</span>
          </div>
        </div>
      </div>

      {/* Upload Zone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          isDragActive
            ? 'border-blue-500 bg-blue-500/10'
            : 'border-gray-700 hover:border-gray-600'
        }`}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-gray-400">Uploading documents...</p>
          </div>
        ) : (
          <>
            <Upload size={40} className="mx-auto mb-4 text-gray-500" />
            <p className="text-lg mb-2">
              {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
            </p>
            <p className="text-sm text-gray-400">
              or click to browse (PDF, DOC, DOCX, XLS, XLSX, TXT, MD)
            </p>
          </>
        )}
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Documents List */}
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-gray-700 text-sm text-gray-400">
          <div className="col-span-5">Name</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-2">Size</div>
          <div className="col-span-2">Uploaded</div>
          <div className="col-span-1"></div>
        </div>

        <div className="divide-y divide-gray-700/50">
          <AnimatePresence>
            {filteredDocs.map((doc) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, height: 0 }}
                className="grid grid-cols-12 gap-4 px-5 py-4 hover:bg-gray-700/30 items-center"
              >
                <div className="col-span-5 flex items-center gap-3">
                  {getFileIcon(doc.type)}
                  <span className="truncate">{doc.name}</span>
                </div>
                <div className="col-span-2">
                  <span className="px-2 py-1 text-xs bg-gray-700 rounded-full">{doc.category}</span>
                </div>
                <div className="col-span-2 text-gray-400 text-sm">{doc.size}</div>
                <div className="col-span-2 text-gray-400 text-sm">{doc.uploaded}</div>
                <div className="col-span-1 flex justify-end">
                  <button
                    onClick={() => deleteDocument(doc.id)}
                    className="p-1.5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredDocs.length === 0 && (
            <div className="py-12 text-center text-gray-400">
              <BookOpen size={40} className="mx-auto mb-4 opacity-50" />
              <p>No documents found</p>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-2 text-blue-400 text-sm hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-900/20 border border-blue-800/50 rounded-xl p-4 flex items-start gap-3">
        <BookOpen size={20} className="text-blue-400 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium">How Knowledge Base Works</p>
          <p className="text-sm text-gray-400 mt-1">
            Documents you upload are processed and indexed. Your AI agents can then search and reference this information when answering questions.
          </p>
        </div>
      </div>
    </div>
  )
}
