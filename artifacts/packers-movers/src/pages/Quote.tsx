import { useState } from "react";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, MapPin, Package, Calendar, Home as HomeIcon } from "lucide-react";
import { Link } from "wouter";

export default function Quote() {
  useDocumentMeta({
    title: "Get a Free Quote | Maharaj Movers",
    description: "Request a custom estimate for your premium relocation. Quick, transparent, and accurate pricing.",
  });

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    date: "",
    size: "2BHK",
    name: "",
    phone: "",
    email: ""
  });

  const updateForm = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="min-h-screen pt-24 pb-12 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Request an Estimate</h1>
            <p className="text-muted-foreground text-lg">Let's craft your perfect moving experience.</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12 relative">
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: "25%" }}
                animate={{ width: `${(step / 4) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="flex justify-between mt-3 text-xs text-muted-foreground font-medium uppercase tracking-wider">
              <span className={step >= 1 ? "text-primary" : ""}>Route</span>
              <span className={step >= 2 ? "text-primary" : ""}>Inventory</span>
              <span className={step >= 3 ? "text-primary" : ""}>Details</span>
              <span className={step >= 4 ? "text-primary" : ""}>Done</span>
            </div>
          </div>

          {/* Form Area */}
          <GlassCard intensity="heavy" className="p-8 md:p-12 overflow-hidden relative min-h-[400px]">
            <AnimatePresence mode="wait">
              
              {/* Step 1 */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2"><MapPin className="text-primary"/> Where are you moving?</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm text-muted-foreground">Moving From</label>
                      <input 
                        type="text" 
                        value={formData.from}
                        onChange={e => updateForm('from', e.target.value)}
                        placeholder="e.g. Mumbai, Bandra" 
                        className="w-full bg-background/50 border border-white/10 focus:border-primary rounded-xl py-3 px-4 outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-muted-foreground">Moving To</label>
                      <input 
                        type="text" 
                        value={formData.to}
                        onChange={e => updateForm('to', e.target.value)}
                        placeholder="e.g. Bangalore, Indiranagar" 
                        className="w-full bg-background/50 border border-white/10 focus:border-primary rounded-xl py-3 px-4 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 pt-4">
                    <label className="text-sm text-muted-foreground">Preferred Move Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                      <input 
                        type="date" 
                        value={formData.date}
                        onChange={e => updateForm('date', e.target.value)}
                        className="w-full bg-background/50 border border-white/10 focus:border-primary rounded-xl py-3 pl-12 pr-4 outline-none transition-colors [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div className="pt-8 flex justify-end">
                    <Button 
                      onClick={nextStep} 
                      disabled={!formData.from || !formData.to || !formData.date}
                      className="bg-primary hover:bg-primary/90 text-white px-8 rounded-full"
                    >
                      Next Step <ArrowRight className="ml-2" size={16} />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2"><HomeIcon className="text-primary"/> What size is your home?</h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {["1BHK", "2BHK", "3BHK", "4BHK", "Villa", "Office"].map(size => (
                      <button
                        key={size}
                        onClick={() => updateForm('size', size)}
                        className={`py-4 rounded-xl border text-center transition-all ${
                          formData.size === size 
                            ? "bg-primary/20 border-primary text-primary" 
                            : "bg-background/50 border-white/10 hover:border-white/30"
                        }`}
                      >
                        <Package className="mx-auto mb-2 opacity-70" size={20} />
                        <span className="font-medium">{size}</span>
                      </button>
                    ))}
                  </div>

                  <div className="pt-8 flex justify-between">
                    <Button variant="ghost" onClick={prevStep} className="rounded-full">Back</Button>
                    <Button onClick={nextStep} className="bg-primary hover:bg-primary/90 text-white px-8 rounded-full">
                      Next Step <ArrowRight className="ml-2" size={16} />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2"><CheckCircle className="text-primary"/> Contact Details</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm text-muted-foreground">Full Name</label>
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={e => updateForm('name', e.target.value)}
                        placeholder="John Doe" 
                        className="w-full bg-background/50 border border-white/10 focus:border-primary rounded-xl py-3 px-4 outline-none transition-colors"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm text-muted-foreground">Phone Number</label>
                        <input 
                          type="tel" 
                          value={formData.phone}
                          onChange={e => updateForm('phone', e.target.value)}
                          placeholder="+91 98765 43210" 
                          className="w-full bg-background/50 border border-white/10 focus:border-primary rounded-xl py-3 px-4 outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-muted-foreground">Email Address</label>
                        <input 
                          type="email" 
                          value={formData.email}
                          onChange={e => updateForm('email', e.target.value)}
                          placeholder="john@example.com" 
                          className="w-full bg-background/50 border border-white/10 focus:border-primary rounded-xl py-3 px-4 outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 flex justify-between">
                    <Button variant="ghost" onClick={prevStep} className="rounded-full">Back</Button>
                    <Button 
                      onClick={nextStep} 
                      disabled={!formData.name || !formData.phone}
                      className="bg-primary hover:bg-primary/90 text-white px-8 rounded-full shadow-[0_0_20px_rgba(var(--primary),0.4)]"
                    >
                      Get My Estimate
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 4 (Success) */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-3xl font-serif font-bold mb-4">Request Received!</h3>
                  <p className="text-muted-foreground max-w-md mx-auto mb-8">
                    Thank you, {formData.name || 'friend'}. Our concierge team is analyzing your route from {formData.from} to {formData.to}. You'll receive a detailed estimate on your phone shortly.
                  </p>
                  <Link href="/">
                    <Button variant="outline" className="rounded-full">Return Home</Button>
                  </Link>
                </motion.div>
              )}

            </AnimatePresence>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
