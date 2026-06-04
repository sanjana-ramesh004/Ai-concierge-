import { useState, useRef } from 'react';
import { Send, Mic, Tag, Copy, Check, Gift, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Voucher {
  id: string;
  brand: string;
  description: string;
  code: string;
  discount: string;
  expiry: string;
  category: string;
  locked?: boolean;
  pointsNeeded?: number;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  vouchers?: Voucher[];
}

const HARDCODED_VOUCHERS: Voucher[] = [
  {
    id: 'v1',
    brand: 'Netflix',
    description: '3 months free subscription',
    code: 'VERI-NFLX-3MO',
    discount: '3 Months Free',
    expiry: 'Dec 31, 2026',
    category: 'Streaming',
  },
  {
    id: 'v2',
    brand: 'Amazon',
    description: '$25 off your next purchase',
    code: 'VERI-AMZ-25OFF',
    discount: '$25 Off',
    expiry: 'Sep 30, 2026',
    category: 'Shopping',
  },
  {
    id: 'v3',
    brand: 'Starbucks',
    description: 'Buy 1 get 1 free beverage',
    code: 'VERI-SBX-BOGO',
    discount: 'BOGO',
    expiry: 'Jul 15, 2026',
    category: 'Food & Drink',
  },
  {
    id: 'v4',
    brand: 'Apple TV+',
    description: '6 months free subscription',
    code: 'VERI-APTV-6MO',
    discount: '6 Months Free',
    expiry: 'Mar 31, 2027',
    category: 'Streaming',
    locked: true,
    pointsNeeded: 250,
  },
  {
    id: 'v5',
    brand: 'Uber Eats',
    description: '$40 off your next 2 orders',
    code: 'VERI-UBER-40OFF',
    discount: '$40 Off',
    expiry: 'Oct 15, 2026',
    category: 'Food & Drink',
    locked: true,
    pointsNeeded: 500,
  },
];

function VoucherCard({ voucher }: { voucher: Voucher }) {
  const [copied, setCopied] = useState(false);
  const [redeemed, setRedeemed] = useState(false);
  const [showRedeemPopup, setShowRedeemPopup] = useState(false);
  const [showCopiedPopup, setShowCopiedPopup] = useState(false);

  const handleCopy = () => {
    if (voucher.locked) return;
    try {
      const el = document.createElement('textarea');
      el.value = voucher.code;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    } catch (_) {}
    setCopied(true);
    setShowCopiedPopup(true);
    setTimeout(() => {
      setCopied(false);
      setShowCopiedPopup(false);
    }, 2500);
  };

  const handleRedeem = () => {
    if (voucher.locked) return;
    setRedeemed(true);
    setShowRedeemPopup(true);
    setTimeout(() => setShowRedeemPopup(false), 3000);
  };

  return (
    <div className="relative" style={{ opacity: voucher.locked ? 0.45 : 1 }}>
      <AnimatePresence>
        {showCopiedPopup && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 z-50 px-3 py-1.5 rounded-xl bg-emerald-500 text-white text-xs whitespace-nowrap shadow-lg"
          >
            ✓ Code copied to clipboard!
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showRedeemPopup && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 z-50 px-3 py-1.5 rounded-xl bg-violet-500 text-white text-xs whitespace-nowrap shadow-lg"
          >
            🎉 Voucher redeemed successfully!
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`rounded-2xl border transition-all overflow-hidden ${
          redeemed
            ? 'border-emerald-400/40 bg-emerald-500/10'
            : voucher.locked
            ? 'border-white/10 bg-white/5'
            : 'border-white/20 bg-white/8 hover:bg-white/12'
        }`}
        style={{ backdropFilter: 'blur(16px)' }}
      >
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-white/50 text-[10px] uppercase tracking-widest">{voucher.category}</span>
                {redeemed && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 border border-emerald-400/30">
                    Redeemed
                  </span>
                )}
                {voucher.locked && (
                  <span className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-white/10 text-white/50 border border-white/15">
                    <Lock className="w-2.5 h-2.5" /> {voucher.pointsNeeded} pts needed
                  </span>
                )}
              </div>
              <div className="text-white font-semibold text-sm">{voucher.brand}</div>
              <div className="text-white/60 text-xs mt-0.5">{voucher.description}</div>
            </div>
            <div className="shrink-0 px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600/60 to-purple-600/60 border border-violet-400/30 text-center">
              <div className="text-white font-bold text-sm leading-none">{voucher.discount}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-3 p-2.5 rounded-xl bg-black/20 border border-white/10">
            <Tag className="w-3.5 h-3.5 text-purple-300 shrink-0" />
            <code className={`text-xs font-mono tracking-widest flex-1 ${voucher.locked ? 'blur-sm select-none text-white/40' : 'text-purple-200'}`}>
              {voucher.locked ? '••••••••••••••' : voucher.code}
            </code>
            {!voucher.locked && (
              <button onClick={handleCopy} className="p-1 rounded-lg hover:bg-white/10 transition-all">
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-white/50 hover:text-white/80" />
                )}
              </button>
            )}
          </div>

          <div className="text-white/30 text-[10px] mt-2">Expires {voucher.expiry}</div>
        </div>

        <div className="px-4 pb-4">
          <button
            onClick={handleRedeem}
            disabled={redeemed || voucher.locked}
            className={`w-full py-2.5 rounded-xl text-sm font-medium transition-all ${
              redeemed
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 cursor-default'
                : voucher.locked
                ? 'bg-white/5 text-white/30 border border-white/10 cursor-not-allowed'
                : 'bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-700 hover:to-purple-700 hover:scale-[1.02] active:scale-[0.98]'
            }`}
          >
            {redeemed ? (
              <span className="flex items-center justify-center gap-2">
                <Check className="w-4 h-4" /> Redeemed
              </span>
            ) : voucher.locked ? (
              <span className="flex items-center justify-center gap-2">
                <Lock className="w-4 h-4" /> Earn {voucher.pointsNeeded} more points to unlock
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Gift className="w-4 h-4" /> Redeem Voucher
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ChatHome() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isGreeting, setIsGreeting] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const botName = "Concierge";
  const userName = "Sam";

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    if (isGreeting) setIsGreeting(false);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "Great news! I found some rewards you can redeem right now. Here are your available vouchers:",
        sender: 'bot',
        timestamp: new Date(),
        vouchers: HARDCODED_VOUCHERS,
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleVoice = () => {
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: typeof window.SpeechRecognition; webkitSpeechRecognition?: typeof window.SpeechRecognition }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: typeof window.SpeechRecognition }).webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognitionRef.current = recognition;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      setInputValue(transcript);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.start();
    setIsListening(true);
  };

  return (
    <div className="w-full max-w-3xl h-full flex flex-col px-6 py-8">
      <AnimatePresence mode="wait">
        {isGreeting ? (
          <motion.div
            key="greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8 text-lg text-white/70 tracking-wide"
            >
              {botName}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-12 text-center text-white"
              style={{ fontSize: '2.5rem', fontWeight: 600, lineHeight: 1.2 }}
            >
              Hi {userName}!<br />
              What do you have in mind today?
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full max-w-xl"
            >
              <div className="relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="w-full px-6 py-4 pr-28 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all text-white placeholder:text-white/50"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  <button
                    onClick={handleVoice}
                    className={`p-2 rounded-xl border transition-all hover:scale-105 active:scale-95 ${
                      isListening
                        ? 'bg-red-500/30 border-red-400/50 text-red-300 animate-pulse'
                        : 'bg-white/10 border-white/20 text-white/60 hover:text-white hover:bg-white/20'
                    }`}
                  >
                    <Mic className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleSend}
                    className="p-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-700 hover:to-purple-700 transition-all hover:scale-105 active:scale-95"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 flex flex-col min-h-0"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 pb-4 border-b border-white/20"
            >
              <div className="text-sm text-white/70 tracking-wide">{botName}</div>
            </motion.div>

            <div className="flex-1 overflow-y-auto mb-6 space-y-5 pr-1">
              <AnimatePresence initial={false}>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-col ${message.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div className={`text-xs text-white/60 mb-1 px-1 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                      {message.sender === 'user' ? userName : botName}
                    </div>
                    <div
                      className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white'
                          : 'bg-white/10 backdrop-blur-xl border border-white/20 text-white'
                      }`}
                    >
                      {message.text}
                    </div>

                    {message.vouchers && message.vouchers.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="mt-3 w-full max-w-[90%] space-y-3"
                      >
                        {message.vouchers.map((voucher) => (
                          <VoucherCard key={voucher.id} voucher={voucher} />
                        ))}
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="w-full px-6 py-4 pr-28 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all text-white placeholder:text-white/50"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                <button
                  onClick={handleVoice}
                  className={`p-2 rounded-xl border transition-all hover:scale-105 active:scale-95 ${
                    isListening
                      ? 'bg-red-500/30 border-red-400/50 text-red-300 animate-pulse'
                      : 'bg-white/10 border-white/20 text-white/60 hover:text-white hover:bg-white/20'
                  }`}
                >
                  <Mic className="w-5 h-5" />
                </button>
                <button
                  onClick={handleSend}
                  className="p-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-700 hover:to-purple-700 transition-all hover:scale-105 active:scale-95"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
