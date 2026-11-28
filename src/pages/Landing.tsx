import { useNavigate, useSearchParams } from 'react-router-dom'
import { GoogleG } from '../components/icons'

// Dummy sign-in: the button just goes to /events.
// To see the "no access" message, open /?error=no-access
export default function Landing() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const noAccess = params.get('error') === 'no-access'

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6">
      <h1 className="m-0 text-center text-[64px] font-extrabold leading-none tracking-tight md:text-[96px]">Events</h1>
      <p className="m-0 mt-2 text-center text-xl font-normal text-muted md:text-2xl">Relive the moment</p>

      <button
        type="button"
        onClick={() => navigate('/events')}
        className="mt-8 flex min-h-[60px] w-full max-w-[360px] cursor-pointer items-center justify-center gap-3.5 rounded-full border-[1.5px] border-edge bg-white text-xl font-extrabold text-[#1f1f1f] md:max-w-[380px]"
      >
        <GoogleG />
        <span>Sign in with Google</span>
      </button>

      {noAccess && (
        <p role="alert" className="m-0 mt-5 max-w-[360px] text-center text-[17px] font-normal leading-normal text-alert md:max-w-[520px] md:text-[19px]">
          No events are shared with this account yet. Please ask the person who shared the event to give access to this email.
        </p>
      )}
    </main>
  )
}
