import ProfessionalHistory from "./ProfessionalHistory";
import { historyContext } from "../../features/consultations/calendar";
import SectionTabs from "../../components/ui/SectionTabs";
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useWorkspace, PageHeading, Panel, Empty, Status } from "../../components/workspace/Workspace";
import { ACTIVE, canRead, money, isUpcomingBooking } from "../../features/consultations/model";
import { fetchWorkspace, transition } from "../../features/consultations/consultationSlice";
import BookingPayment from "./BookingPayment";
import RefundRequest from "../../components/workspace/RefundRequest";
import MoveWeeklyBooking from "../../components/workspace/MoveWeeklyBooking";
import ReasonDialog from "../../components/ui/ReasonDialog";
import { Documents } from "./Room";
import PatientQueues from "./PatientQueues";
import AppointmentOffers from "../../components/workspace/AppointmentOffers";
import { ClinicList } from "./Clinics";
import { PatientContext, ChatMessages, Prescription } from "./ConsultationRecord";
import ResolveUnfinished from "../../components/workspace/ResolveUnfinished";
import GlobalLoader from "../../components/ui/GlobalLoader";

export function Bookings({ history = false }) {
  const s = useWorkspace();
  if (!history && s.role === "user") return <PatientQueues />;
  if (history && ["doctor", "lawyer", "counsellor"].includes(s.role)) return <ProfessionalHistory />;
  const list = s.bookings.filter((b) => canRead(s, b) && (history !== isUpcomingBooking(b, s.sessions.find((session) => session.id === b.sessionId))));
  return <><PageHeading title={history ? "Your consultation history." : "Your upcoming conversations."}>{history ? "Revisit consultation records, shared notes, and professional documents." : "Follow your booking from payment to the waiting room."}</PageHeading><SectionTabs ids={history ? ["clinics", "consultations"] : ["consultations"]} order={["consultations", "clinics"]}>{history && <ClinicList embedded view="history" title="Past group clinics" />}<Panel title={history ? "Past private consultations" : "Private consultations"}>{history && s.role === "user" && <AppointmentOffers embedded history />}{list.length ? <div className="past-bookings">{list.slice().reverse().map((b) => <div className="ws-row" key={b.id}><div><h3>{s.professionals.find((p) => p.id === b.professionalId)?.name}</h3><p>{s.role !== "user" && b.patientName + " · "}{s.sessions.find((x) => x.id === b.sessionId)?.date} · {money(b.fee)}</p></div><Status>{b.status}</Status><Link className="ws-link secondary" to={"/app/booking/" + b.id}>View record →</Link></div>)}</div> : <Empty title={history ? "No past consultations yet" : "No bookings yet"}>Your consultations will appear here as you work through the booking flow.</Empty>}</Panel></SectionTabs></>;
}
export function BookingDetails() {
  const { id } = useParams();
  const s = useWorkspace();
  const dispatch = useDispatch();
  const [cancel, setCancel] = useState(false);
  const [opening, setOpening] = useState(true);
  const b = s.bookings.find((b) => b.id === id);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const paymentReturn = params.get("payment");
  const history = historyContext(params);
  const historyQuery = new URLSearchParams(params); historyQuery.delete("session");
  const historyBack = history ? params.get("session") ? "/app/history/session/" + encodeURIComponent(params.get("session")) + "?" + historyQuery : history.dayUrl : null;
  const personQuery = new URLSearchParams();
  const positivePage = (value) => Number.isSafeInteger(Number(value)) && Number(value) > 0 ? String(Number(value)) : "1";
  if (params.get("peopleQuery")) personQuery.set("q", params.get("peopleQuery").slice(0, 120));
  personQuery.set("peoplePage", positivePage(params.get("peoplePage")));
  personQuery.set("page", positivePage(params.get("recordsPage")));
  const personBack = ["doctor", "lawyer", "counsellor"].includes(s.role) && params.get("person") === b?.patientId
    ? "/app/people/" + encodeURIComponent(b.patientId) + "?" + personQuery : null;

  useEffect(() => {
    let active = true;
    setOpening(true);
    dispatch(fetchWorkspace()).finally(() => { if (active) setOpening(false); });
    return () => { active = false; };
  }, [id, dispatch]);
  useEffect(() => {
    if (paymentReturn !== "return" || s.role !== "user") return;
    if (b?.payment === "paid" && ["WAITING", "NEXT", "IN CONSULTATION"].includes(b.status)) {
      navigate(b.status === "IN CONSULTATION" ? `/app/room/${id}` : "/app/bookings?tab=consultations", { replace: true });
      return;
    }
    if (["failed", "cancelled", "refund requested", "refunded", "chargedback"].includes(b?.payment) || ["CANCELLED", "NO-SHOW", "COMPLETED"].includes(b?.status)) return;
    dispatch(fetchWorkspace());
    const poll = () => { if (!document.hidden) dispatch(fetchWorkspace()); };
    const timer = setInterval(poll, 5000);
    document.addEventListener("visibilitychange", poll);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", poll); };
  }, [paymentReturn, s.role, b?.payment, b?.status, id, dispatch, navigate]);
  if (!canRead(s, b)) return opening ? <GlobalLoader message="Loading your booking…" /> : <Empty title="Record unavailable">This record is not available in the current workspace.</Empty>;
  const p = s.professionals.find((p) => p.id === b.professionalId);
  const session = s.sessions.find((x) => x.id === b.sessionId);
  const position = b.position || 0;
  const waitingPayment = paymentReturn === "return" && b.payment !== "paid" && !["refund requested", "refunded", "chargedback", "failed", "cancelled"].includes(b.payment) && b.status === "PAYMENT PENDING";
  return <>
    {personBack && <Link className="history-back" to={personBack}>← Back to {s.role !== "doctor" ? "client" : "patient"} records</Link>}
    {!personBack && historyBack && <Link className="history-back" to={historyBack}>← {params.get("session") ? "Back to session records" : "Back to day details"}</Link>}
    <PageHeading title={p?.name || "Your consultation"} action={<Status>{b.status}</Status>}>{session ? `${session.date} · ${session.start}–${session.end}` : "Consultation record"} · {p?.speciality}</PageHeading>
    {opening && <GlobalLoader className="booking-loading" label={waitingPayment ? "Checking payment confirmation" : undefined} message={waitingPayment ? "Waiting for PAYable to confirm your payment. Your queue will open automatically once confirmed. Please do not pay again while confirmation is pending." : "Loading your booking…"} />}
    {!opening && waitingPayment && <GlobalLoader label="Checking payment confirmation" message="Waiting for PAYable to confirm your payment. Your queue will open automatically once confirmed. Please do not pay again while confirmation is pending." />}
    {paymentReturn === "return" && b.payment !== "paid" && !waitingPayment && <div className="ws-notice flex items-start gap-3" role="status"><p>{["refund requested", "refunded", "chargedback"].includes(b.payment) ? "This payment needs review or has been reversed. Please check its status below; it has not added you to the queue." : b.status === "CANCELLED" ? "This reservation has expired or was cancelled. Any payment received for it requires refund review." : "Payment was not completed. You can retry below."}</p></div>}
    {paymentReturn === "cancel" && <p className="ws-notice">Checkout was cancelled. Your booking is awaiting payment; you can retry before it expires.</p>}
    <SectionTabs ids={["summary", "documents", "patient", ...(p?.role === "doctor" ? ["prescription"] : []), "chat"]} labels={["Booking & payment", "Documents", "Patient information", ...(p?.role === "doctor" ? ["Prescription"] : []), "Chat"]}><div className="ws-grid-two"><Panel title="Booking summary"><div className="ws-row"><span>Consultation fee</span><strong>{money(b.fee)}</strong></div><div className="ws-row"><span>Payment</span><Status>{b.payment}</Status></div><div className="ws-row booking-discussion-row"><span>What would you like to discuss?</span><strong className="booking-discussion-value whitespace-pre-wrap">{b.reason || "No discussion notes provided."}</strong></div>
      <BookingPayment booking={b} showFailure />
      {s.role === "user" && <RefundRequest booking={b} session={session} />}
      <MoveWeeklyBooking booking={b} />
      {s.role === "user" && ["PAYMENT PENDING", "WAITING", "NEXT"].includes(b.status) && <button className="ws-link secondary mt-5" onClick={() => setCancel(true)}>Cancel booking</button>}
    </Panel><Panel title={b.status === "COMPLETED" ? "Consultation record" : "Your waiting room"}>
      {ACTIVE.includes(b.status) ? <><span className="ws-queue-number">{b.status === "IN CONSULTATION" ? "Ready" : position}</span><h3>{b.status === "IN CONSULTATION" ? "Your professional has called you." : b.status === "NEXT" ? "You're next. Please be ready." : Math.max(0, position - 1) + " people ahead of you."}</h3><p className="mt-3">Your position updates automatically. Wait for {p.name} to call you before joining the room.</p>{b.status === "IN CONSULTATION" && <Link to={"/app/room/" + b.id} className="ws-link mt-6">Join consultation →</Link>}</> : b.status === "COMPLETED" ? <><h3>Notes shared with you</h3><p className="whitespace-pre-wrap mt-3">{b.notes || "No shared notes were added."}</p><h3 className="mt-6">Follow-up recommendation</h3><p className="whitespace-pre-wrap mt-3">{b.followUp || "No follow-up recommendation recorded."}</p>{s.role !== "user" && <><h3 className="mt-6">Private professional notes</h3><p className="whitespace-pre-wrap mt-3">{b.privateNotes || "No private notes."}</p></>}</> : b.status === "PAYMENT PENDING" ? <><span className="ws-queue-number">{(b.queueSize || 0) + 1}</span><h3>Next available queue number</h3><p className="mt-3">Complete secure payment to reserve this spot. Your final number may change if others complete payment first.</p></> : <p>This consultation is no longer in the active queue.</p>}
    </Panel></div>

    <div className="ws-space"><Documents booking={b} /></div>
    <div className="ws-space"><PatientContext booking={b} /></div>
    {p?.role === "doctor" && <div className="ws-space"><Prescription key={b.id} booking={b} /></div>}
    <div className="ws-space"><Panel title="Consultation chat"><div className="ws-chat"><ChatMessages booking={b} /></div></Panel></div>
    </SectionTabs><ResolveUnfinished booking={b} />
    {cancel && <ReasonDialog title="Cancel this booking?" text="Your place will be released. If payment was already verified, it will be marked for refund review." busy={s.pending > 0} onClose={() => setCancel(false)} onConfirm={async (reason) => { await dispatch(transition({ id, status: "CANCELLED", reason })); setCancel(false); }} />}
  </>;
}
