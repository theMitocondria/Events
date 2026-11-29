import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CURRENT_USER } from '../data/mock'
import Button from './Button'
import RequestUploadDialog from './RequestUploadDialog'

export default function TopBar() {
  const navigate = useNavigate()
  const [askUpload, setAskUpload] = useState(false)

  return (
    <>
      <header className="flex min-h-[72px] items-center justify-between border-b border-line bg-cream px-6 md:px-12">
        <Link to="/events" className="text-[28px] font-extrabold tracking-tight text-ink no-underline">
          Events
        </Link>
        <div className="flex items-center gap-2.5">
          <Button size="nav" onClick={() => (CURRENT_USER.isUploader ? navigate('/upload') : setAskUpload(true))}>
            Upload
          </Button>
          <Button size="nav" variant="secondary" onClick={() => navigate('/')}>
            Sign out
          </Button>
        </div>
      </header>
      {askUpload && <RequestUploadDialog onClose={() => setAskUpload(false)} />}
    </>
  )
}
