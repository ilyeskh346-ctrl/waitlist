import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertWaitlistSchema } from "@shared/schema";
import { useJoinWaitlist, useUpdateBusinessType, useUpdateMessagesPerDay } from "@/hooks/use-waitlist";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Mail, Briefcase, MessageSquare } from "lucide-react";
import type { WaitlistInput } from "@shared/routes";

const BUSINESS_TYPES = [
  "تجارة إلكترونية",
  "SaaS",
  "وكالة تسويق",
  "عقارات",
  "رعاية صحية",
  "تعليم",
  "مالية",
  "مطعم",
];

const MESSAGES_OPTIONS = [
  "أقل من 50",
  "50 - 100",
  "100 - 500",
  "500 - 1000",
  "1000 - 5000",
  "أكثر من 5000",
];

type Step = "email" | "business" | "messages" | "success";

export function WaitlistForm() {
  const [step, setStep] = useState<Step>("email");
  const [entryId, setEntryId] = useState<number | null>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<string | null>(null);
  const [customBusiness, setCustomBusiness] = useState("");
  const [selectedMessages, setSelectedMessages] = useState<string | null>(null);
  const { toast } = useToast();
  const joinMutation = useJoinWaitlist();
  const updateBusinessMutation = useUpdateBusinessType();
  const updateMessagesMutation = useUpdateMessagesPerDay();

  const emailForm = useForm<WaitlistInput>({
    resolver: zodResolver(insertWaitlistSchema),
    defaultValues: {
      email: "",
    },
  });

  const onEmailSubmit = (data: WaitlistInput) => {
    joinMutation.mutate(data, {
      onSuccess: (result) => {
        setEntryId(result.id);
        setStep("business");
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "خطأ",
          description: error.message,
        });
      },
    });
  };

  const onBusinessSubmit = () => {
    const businessType = selectedBusiness === "other" ? customBusiness : selectedBusiness;
    if (!businessType || !entryId) return;

    updateBusinessMutation.mutate(
      { id: entryId, data: { businessType } },
      {
        onSuccess: () => {
          setStep("messages");
        },
        onError: (error) => {
          toast({
            variant: "destructive",
            title: "خطأ",
            description: error.message,
          });
        },
      }
    );
  };

  const onMessagesSubmit = () => {
    if (!selectedMessages || !entryId) return;

    updateMessagesMutation.mutate(
      { id: entryId, data: { messagesPerDay: selectedMessages } },
      {
        onSuccess: () => {
          setStep("success");
          toast({
            title: "مرحباً بك!",
            description: "تمت إضافتك إلى قائمة الانتظار بنجاح.",
          });
        },
        onError: (error) => {
          toast({
            variant: "destructive",
            title: "خطأ",
            description: error.message,
          });
        },
      }
    );
  };

  const resetForm = () => {
    setStep("email");
    setEntryId(null);
    setSelectedBusiness(null);
    setCustomBusiness("");
    setSelectedMessages(null);
    emailForm.reset();
  };

  return (
    <div className="w-full max-w-md mx-auto relative z-10">
      <AnimatePresence mode="wait">
        {step === "email" && (
          <motion.div
            key="email"
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <Form {...emailForm}>
              <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-4">
                <FormField
                  control={emailForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors duration-200">
                          <Mail className="h-5 w-5" />
                        </div>
                        <FormControl>
                          <Input
                            placeholder="أدخل بريدك الإلكتروني"
                            className="pl-12 h-14 bg-white/5 border-white/10 rounded-xl text-lg placeholder:text-muted-foreground/60 focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
                            disabled={joinMutation.isPending}
                            data-testid="input-email"
                            {...field}
                          />
                        </FormControl>
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                      </div>
                      <FormMessage className="pl-2" />
                    </FormItem>
                  )}
                />
                
                <Button
                  type="submit"
                  disabled={joinMutation.isPending}
                  data-testid="button-submit-email"
                  className="w-full h-14 rounded-xl text-lg font-semibold bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {joinMutation.isPending ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        جاري الانضمام...
                      </>
                    ) : (
                      <>
                        انضم للوصول المبكر
                        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Button>
              </form>
            </Form>
          </motion.div>
        )}

        {step === "business" && (
          <motion.div
            key="business"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <div className="mx-auto w-12 h-12 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-2">ما هو نوع عملك؟</h3>
              <p className="text-sm text-muted-foreground">ساعدنا في تخصيص تجربتك</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {BUSINESS_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setSelectedBusiness(type);
                    setCustomBusiness("");
                  }}
                  data-testid={`button-business-${type.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`p-3 rounded-xl border text-sm font-medium transition-all duration-200 ${
                    selectedBusiness === type
                      ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-cyan-500/50 text-white"
                      : "bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10 hover:border-white/20"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">أو</span>
              </div>
            </div>

            <div className="relative group">
              <Input
                placeholder="أدخل نوع عملك"
                value={customBusiness}
                onChange={(e) => {
                  setCustomBusiness(e.target.value);
                  setSelectedBusiness("other");
                }}
                data-testid="input-custom-business"
                className="h-12 bg-white/5 border-white/10 rounded-xl placeholder:text-muted-foreground/60 focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
              />
            </div>

            <Button
              type="button"
              onClick={onBusinessSubmit}
              disabled={updateBusinessMutation.isPending || (!selectedBusiness && !customBusiness)}
              data-testid="button-submit-business"
              className="w-full h-14 rounded-xl text-lg font-semibold bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 relative overflow-hidden group disabled:opacity-50"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {updateBusinessMutation.isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    جاري الحفظ...
                  </>
                ) : (
                  <>
                    متابعة
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>
          </motion.div>
        )}

        {step === "messages" && (
          <motion.div
            key="messages"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <div className="mx-auto w-12 h-12 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-2">كم عدد الرسائل يومياً؟</h3>
              <p className="text-sm text-muted-foreground">ساعدنا في فهم احتياجاتك</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {MESSAGES_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedMessages(option)}
                  data-testid={`button-messages-${option.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`p-3 rounded-xl border text-sm font-medium transition-all duration-200 ${
                    selectedMessages === option
                      ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-cyan-500/50 text-white"
                      : "bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10 hover:border-white/20"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <Button
              type="button"
              onClick={onMessagesSubmit}
              disabled={updateMessagesMutation.isPending || !selectedMessages}
              data-testid="button-submit-messages"
              className="w-full h-14 rounded-xl text-lg font-semibold bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 relative overflow-hidden group disabled:opacity-50"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {updateMessagesMutation.isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    جاري الحفظ...
                  </>
                ) : (
                  <>
                    إكمال
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>
          </motion.div>
        )}

        {step === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass-card p-8 rounded-2xl text-center border-t border-primary/20"
          >
            <div className="mx-auto w-16 h-16 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">أنت في القائمة!</h3>
            <p className="text-muted-foreground mb-6">
              سنبلغك فور فتح الوصول المبكر. راقب بريدك الوارد.
            </p>
            <Button 
              variant="outline" 
              className="w-full border-primary/20 hover:bg-primary/10 hover:text-primary transition-all duration-300"
              onClick={resetForm}
              data-testid="button-add-another"
            >
              إضافة بريد آخر
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
