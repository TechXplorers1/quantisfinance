import PageLayout from "@/components/PageLayout";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { ArrowRight, ArrowLeft, CheckCircle2, Calendar, User, Briefcase, MessageSquare } from "lucide-react";

const steps = ["Your Info", "Service", "Date & Time", "Details", "Confirm"];
const services = ["Tax Planning", "Audit & Assurance", "Bookkeeping", "Financial Consulting"];
const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

const BookConsultation = () => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", date: "", time: "", message: "" });
  const [confirmed, setConfirmed] = useState(false);

  const update = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }));
  const next = () => setStep((s) => Math.min(s + 1, 4));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const canNext = () => {
    if (step === 0) return form.name && form.email;
    if (step === 1) return form.service;
    if (step === 2) return form.date && form.time;
    return true;
  };

  const confirm = () => setConfirmed(true);

  const stepIcons = [User, Briefcase, Calendar, MessageSquare, CheckCircle2];

  return (
    <PageLayout>
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="container px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Get Started</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Book a Consultation</h1>
            <p className="text-muted-foreground text-lg">Schedule a free consultation with our financial experts.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container px-6 max-w-2xl mx-auto">
          {/* Progress */}
          {!confirmed && (
            <div className="flex items-center justify-between mb-12">
              {steps.map((label, i) => {
                const Icon = stepIcons[i];
                return (
                  <div key={label} className="flex flex-col items-center gap-2 flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      <Icon size={18} />
                    </div>
                    <span className="text-xs text-muted-foreground hidden sm:block">{label}</span>
                  </div>
                );
              })}
            </div>
          )}

          <div className="glass-card p-10">
            {confirmed ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} className="text-accent" />
                </div>
                <h2 className="font-serif text-3xl font-bold mb-4">Consultation Booked!</h2>
                <p className="text-muted-foreground mb-8">We've received your booking request and will confirm via email shortly.</p>
                <div className="glass-card p-6 text-left space-y-3 mb-8">
                  <p><span className="font-semibold">Name:</span> <span className="text-muted-foreground">{form.name}</span></p>
                  <p><span className="font-semibold">Email:</span> <span className="text-muted-foreground">{form.email}</span></p>
                  <p><span className="font-semibold">Service:</span> <span className="text-muted-foreground">{form.service}</span></p>
                  <p><span className="font-semibold">Date:</span> <span className="text-muted-foreground">{form.date}</span></p>
                  <p><span className="font-semibold">Time:</span> <span className="text-muted-foreground">{form.time}</span></p>
                </div>
              </motion.div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                  {step === 0 && (
                    <div className="space-y-6">
                      <h3 className="font-serif text-2xl font-bold">Basic Information</h3>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Full Name *</label>
                        <Input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="John Smith" className="bg-background" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Email *</label>
                        <Input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="john@company.com" className="bg-background" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Phone</label>
                        <Input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+1 (555) 000-0000" className="bg-background" />
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="space-y-6">
                      <h3 className="font-serif text-2xl font-bold">Select a Service</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {services.map((s) => (
                          <button key={s} onClick={() => update("service", s)} className={`p-5 rounded-xl border-2 text-left transition-all ${form.service === s ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}>
                            <p className="font-semibold text-sm">{s}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <h3 className="font-serif text-2xl font-bold">Choose Date & Time</h3>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Date *</label>
                        <Input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className="bg-background" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Time *</label>
                        <div className="grid grid-cols-4 gap-3">
                          {timeSlots.map((t) => (
                            <button key={t} onClick={() => update("time", t)} className={`py-3 rounded-lg border text-sm transition-all ${form.time === t ? "border-primary bg-primary/5 font-semibold" : "border-border hover:border-primary/30"}`}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <h3 className="font-serif text-2xl font-bold">Additional Details</h3>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Message or Requirements</label>
                        <Textarea value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Tell us about your needs..." rows={5} className="bg-background" />
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-6">
                      <h3 className="font-serif text-2xl font-bold">Confirm Your Booking</h3>
                      <div className="space-y-3">
                        <p><span className="font-semibold">Name:</span> <span className="text-muted-foreground">{form.name}</span></p>
                        <p><span className="font-semibold">Email:</span> <span className="text-muted-foreground">{form.email}</span></p>
                        {form.phone && <p><span className="font-semibold">Phone:</span> <span className="text-muted-foreground">{form.phone}</span></p>}
                        <p><span className="font-semibold">Service:</span> <span className="text-muted-foreground">{form.service}</span></p>
                        <p><span className="font-semibold">Date:</span> <span className="text-muted-foreground">{form.date}</span></p>
                        <p><span className="font-semibold">Time:</span> <span className="text-muted-foreground">{form.time}</span></p>
                        {form.message && <p><span className="font-semibold">Notes:</span> <span className="text-muted-foreground">{form.message}</span></p>}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}

            {/* Navigation */}
            {!confirmed && (
              <div className="flex justify-between mt-10">
                <Button variant="ghost" onClick={prev} disabled={step === 0} className="gap-2">
                  <ArrowLeft size={16} /> Back
                </Button>
                {step < 4 ? (
                  <Button variant="glow" onClick={next} disabled={!canNext()} className="gap-2">
                    Next <ArrowRight size={16} />
                  </Button>
                ) : (
                  <Button variant="glow" onClick={confirm} className="gap-2">
                    Confirm Booking <CheckCircle2 size={16} />
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default BookConsultation;
