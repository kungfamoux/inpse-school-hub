import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, X, Send, Bot, User, Phone, Calendar, BookOpen, Banknote } from "lucide-react";

// Comprehensive knowledge base for INPSE School
const knowledgeBase = {
  // Admissions
  admission: {
    keywords: ['admission', 'admit', 'enroll', 'enrol', 'register', 'apply', 'application', 'join', 'start'],
    response: "To enroll your child at INPSE, you'll need: 1) Completed application form (available at school office), 2) Birth certificate (original and photocopy), 3) 2 recent passport photographs, 4) Previous school records/transcripts, 5) Immunization records. You can visit our Contact page to schedule a school visit or apply directly at our office at 17 Hill View, Trans Ekulu, Enugu.",
    category: 'admissions',
    followUp: "Would you like me to help you schedule a school visit?"
  },
  requirements: {
    keywords: ['requirement', 'need', 'document', 'paper', 'what do i need'],
    response: "Admission requirements include: Birth certificate (original + 2 copies), 2 passport photographs (recent), previous school records/transcripts, immunization/health records, completed application form, and parent/guardian ID. All documents should be submitted to the school office.",
    category: 'admissions',
    followUp: "Do you have all these documents ready?"
  },
  age: {
    keywords: ['age', 'old', 'year', 'grade', 'class'],
    response: "We accept children from ages 2-12 for our Nursery and Primary programs. Nursery section: 2-5 years (Pre-Nursery, Nursery 1-2). Primary section: 6-12 years (Primary 1-6). Each class has age-appropriate curriculum and activities.",
    category: 'admissions',
    followUp: "What age is your child? I can tell you which class they'd join."
  },
  process: {
    keywords: ['process', 'how', 'step', 'procedure', 'how to apply'],
    response: "Admission process: 1) Obtain application form from school office, 2) Complete and submit with required documents, 3) Schedule and attend assessment/interview, 4) Receive admission letter, 5) Pay acceptance fee, 6) Complete registration. The entire process takes 1-2 weeks.",
    category: 'admissions',
    followUp: "Would you like to schedule an assessment?"
  },
  
  // Fees
  fee: {
    keywords: ['fee', 'payment', 'cost', 'price', 'pay', 'money', 'tuition', 'charge'],
    response: "School fees vary by grade level (Nursery vs Primary). Fees cover tuition, textbooks, and basic materials. Contact our finance office at i.inps@yahoo.com or call +234 8161 690 483 for the current fee schedule. We accept bank transfers and provide official receipts.",
    category: 'fees',
    followUp: "Would you like me to connect you with our finance office?"
  },
  discount: {
    keywords: ['discount', 'reduce', 'cheaper', 'afford', 'sibling', 'multiple'],
    response: "Yes! We offer generous sibling discounts: 10% discount for the 2nd child, 15% discount for the 3rd child, and 20% discount for the 4th child and beyond. We also have flexible payment plans - you can pay in 2-3 installments per term.",
    category: 'fees',
    followUp: "How many children would you like to enroll?"
  },
  payment: {
    keywords: ['payment method', 'how to pay', 'bank', 'transfer', 'installment'],
    response: "Payment methods: Bank transfer to our designated school account (details available at office), cash payments at school office during working hours. We offer installment plans: 50% at resumption, 25% mid-term, 25% end of term. All payments receive official receipts.",
    category: 'fees',
    followUp: "Would you like the bank account details?"
  },
  
  // Curriculum
  curriculum: {
    keywords: ['curriculum', 'subject', 'learn', 'teach', 'study', 'lesson', 'academic', 'class'],
    response: "Our comprehensive curriculum includes: Core subjects (Mathematics, English Language, Basic Science, Social Studies), Languages (French, Igbo), Computer Studies/ICT, Physical Education, Creative Arts, and Religious Studies. We follow the Nigerian Basic Education Curriculum with international teaching standards and modern teaching aids.",
    category: 'curriculum',
    followUp: "Would you like details about a specific subject?"
  },
  teacher: {
    keywords: ['teacher', 'staff', 'faculty', 'qualified', 'trained'],
    response: "Our teachers are highly qualified professionals with NCE, B.Ed, or higher qualifications. All staff undergo regular professional development training. We maintain low student-teacher ratios (maximum 25:1) to ensure individual attention. Our staff are experienced, dedicated, and passionate about child development.",
    category: 'curriculum',
    followUp: "Would you like to meet our teachers during a visit?"
  },
  exam: {
    keywords: ['exam', 'test', 'assessment', 'ca', 'continuous assessment'],
    response: "We have regular assessments throughout the term: First CA (mid-term), Second CA (late term), and End of Term Examinations. Assessments include written tests, oral presentations, projects, and practical work. Results are communicated to parents via report cards and the Parent Portal.",
    category: 'curriculum',
    followUp: "Would you like to know about our grading system?"
  },
  
  // Facilities
  facility: {
    keywords: ['facility', 'building', 'classroom', 'library', 'playground', 'compound', 'environment'],
    response: "Our modern facilities include: Spacious, well-ventilated classrooms with modern furniture, well-stocked library with age-appropriate books, computer lab with modern systems, science lab for practical lessons, safe playground with age-appropriate equipment, clean restrooms, and secure perimeter. Visit our Gallery page to see photos!",
    category: 'facilities',
    followUp: "Would you like to schedule a tour to see our facilities?"
  },
  safe: {
    keywords: ['safe', 'security', 'protect', 'guard', 'danger'],
    response: "Student safety is our top priority. Security measures include: 24/7 security personnel at gate and premises, CCTV monitoring system, secure perimeter fencing with locked gates, visitor sign-in and identification system, teacher supervision during break times, and emergency response protocols. All staff are vetted and trained in child safety.",
    category: 'facilities',
    followUp: "Do you have any specific safety concerns I can address?"
  },
  
  // Contact & Location
  location: {
    keywords: ['location', 'where', 'address', 'place', 'find', 'map', 'direction'],
    response: "We're located at 17 Hill View, Trans Ekulu, Enugu, Enugu State, Nigeria. We're easily accessible from major roads in Trans Ekulu. We have adequate parking space for visitors. If you need directions, I can help you navigate, or you can use Google Maps with our address.",
    category: 'contact',
    followUp: "Would you like me to help you schedule a visit?"
  },
  contact: {
    keywords: ['contact', 'call', 'phone', 'email', 'reach', 'speak', 'talk'],
    response: "You can reach us through: Phone: +234 8161 690 483 or +234 8033 606 855 (Mon-Fri 8AM-4PM, Sat 9AM-1PM). Email: i.inps@yahoo.com. In-person: Visit us at 17 Hill View, Trans Ekulu, Enugu. For urgent matters, calling during office hours is best.",
    category: 'contact',
    followUp: "Would you like me to help you schedule a callback?"
  },
  hour: {
    keywords: ['hour', 'time', 'open', 'close', 'when', 'schedule'],
    response: "School Hours: Monday-Friday 8:00 AM - 4:00 PM (academic day), Saturday 9:00 AM - 1:00 PM (administrative), Sunday: Closed. Office hours align with school hours. Afternoon lessons begin from 4th May. The school observes all public holidays as announced by the government.",
    category: 'contact',
    followUp: "When would you like to visit?"
  },
  
  // Activities
  activity: {
    keywords: ['activity', 'sport', 'club', 'extra', 'co-curricular', 'play', 'game'],
    response: "We offer diverse co-curricular activities: Sports (football, basketball, athletics, track & field), Music and choir, French Language Club, Computer/ICT Club, Arts & Crafts, Debating and Public Speaking, Educational competitions (MAN Olympiad, Rotary Club competitions), and cultural activities. These help develop well-rounded students.",
    category: 'activities',
    followUp: "Which activity interests your child most?"
  },
  
  // Calendar & Events
  calendar: {
    keywords: ['calendar', 'event', 'schedule', 'term', 'holiday', 'break'],
    response: "Current Term (Third Term 2025/2026): Resumes 27th April, Open Day 20th May, Mid-Term Break 16th-19th June, Exams 6th-10th July, Transition Ceremony 16th July, Closure 24th July. PTA meetings: Executive (28th May), General (25th June) at 4:00 PM. Check our Newsletter page for full calendar.",
    category: 'calendar',
    followUp: "Would you like details about a specific event?"
  },
  pta: {
    keywords: ['pta', 'parent teacher', 'meeting', 'association'],
    response: "PTA (Parent-Teacher Association) meetings are held regularly: Executive meetings monthly, General meetings once per term. The next PTA General meeting is Thursday 25th June at 4:00 PM. PTA is a great way to get involved in your child's education and connect with other parents.",
    category: 'calendar',
    followUp: "Would you like to know more about PTA activities?"
  },
  
  // General
  about: {
    keywords: ['about', 'who', 'what', 'inpse', 'school', 'history', 'story'],
    response: "INPSE (International Nursery & Primary School Enugu) has been providing quality education for over 20 years. Located at 17 Hill View, Trans Ekulu, we focus on academic excellence, moral values, and holistic child development. Our mission is to nurture confident, well-rounded students prepared for future success. We've produced many successful alumni.",
    category: 'about',
    followUp: "What specific aspect would you like to know more about?"
  },
  achievement: {
    keywords: ['achievement', 'award', 'win', 'success', 'result', 'performance'],
    response: "Our students consistently excel in competitions: Recent achievements include top positions in the Mathematics Association of Nigeria (MAN) Olympiad Quiz 2024, excellence in the National Rotary Club Competition 2024, and outstanding performance in state and national assessments. We're proud of our students' academic and co-curricular achievements.",
    category: 'about',
    followUp: "Would you like to know about our academic performance?"
  },
  hello: {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
    response: "Hello! Welcome to INPSE School. I'm your AI assistant here to help with information about admissions, fees, curriculum, facilities, school calendar, or any other questions. How can I assist you today?",
    category: 'greeting',
    followUp: null
  },
  thanks: {
    keywords: ['thank', 'thanks', 'appreciate', 'goodbye', 'bye'],
    response: "You're very welcome! I'm glad I could help. If you have more questions about INPSE School, feel free to ask anytime. We'd love to welcome you and your child to our school family!",
    category: 'greeting',
    followUp: null
  },
  help: {
    keywords: ['help', 'assist', 'support', 'what can you do'],
    response: "I can help you with: Admissions (requirements, process, age requirements), Fees (payment, discounts, schedules), Curriculum (subjects, teachers, assessments), Facilities (classrooms, security, amenities), Contact (location, hours, phone numbers), Calendar (events, holidays, PTA meetings), and general school information. What would you like to know?",
    category: 'greeting',
    followUp: null
  }
};

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  category?: string;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: "Hello! 👋 Welcome to INPSE School. I'm here to help you with admissions, fees, curriculum, facilities, or any questions. How can I assist you today?",
      timestamp: new Date(),
      category: 'greeting'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showCallback, setShowCallback] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findBestMatch = (query: string) => {
    const lowerQuery = query.toLowerCase();
    let bestMatch = null;
    let highestScore = 0;

    for (const [key, data] of Object.entries(knowledgeBase)) {
      let score = 0;
      data.keywords.forEach(keyword => {
        if (lowerQuery.includes(keyword)) {
          score += 1;
          if (lowerQuery.startsWith(keyword)) score += 0.5;
        }
      });

      if (score > highestScore) {
        highestScore = score;
        bestMatch = { key, ...data };
      }
    }

    return bestMatch;
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const match = findBestMatch(inputValue);

    if (match && match.response) {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: match.response,
        timestamp: new Date(),
        category: match.category
      };
      setMessages(prev => [...prev, botMessage]);

      // Add follow-up if available
      if (match.followUp) {
        setTimeout(() => {
          const followUpMessage: Message = {
            id: (Date.now() + 2).toString(),
            type: 'bot',
            content: match.followUp,
            timestamp: new Date(),
            category: match.category
          };
          setMessages(prev => [...prev, followUpMessage]);
        }, 1000);
      }
    } else {
      const fallbackMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: "I'm not sure I understand. Would you like me to connect you with a staff member who can help better? Or try asking about admissions, fees, curriculum, or facilities.",
        timestamp: new Date(),
        category: 'general'
      };
      setMessages(prev => [...prev, fallbackMessage]);
    }

    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  const scheduleCallback = () => {
    setShowCallback(true);
  };

  if (showCallback) {
    return (
      <Card className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-96 max-h-[500px] shadow-2xl z-50">
        <CardHeader className="bg-blue-600 text-white">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Schedule Callback</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setShowCallback(false)} className="text-white hover:bg-blue-700">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <p className="text-sm text-gray-600">Leave your details and we'll call you back within 24 hours.</p>
          <Input placeholder="Your Name" className="mb-2" />
          <Input placeholder="Phone Number" type="tel" className="mb-2" />
          <Input placeholder="Best time to call" className="mb-4" />
          <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => {
            alert("Callback request submitted! We'll call you soon.");
            setShowCallback(false);
          }}>
            <Phone className="h-4 w-4 mr-2" />
            Request Callback
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className="relative">
            {/* Pulse animation ring */}
            <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75"></div>
            <div className="absolute inset-0 bg-blue-400 rounded-full animate-pulse opacity-50"></div>

            {/* Main button */}
            <Button
              onClick={() => setIsOpen(true)}
              className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-2xl border-4 border-white transform hover:scale-110 transition-all duration-300"
              size="icon"
            >
              <MessageSquare className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
              {/* Notification dot */}
              <span className="absolute top-0 right-0 w-3 h-3 sm:w-4 sm:h-4 bg-red-500 rounded-full border-2 border-white animate-bounce"></span>
            </Button>
          </div>

          {/* Floating label - hidden on mobile */}
          <div className="hidden sm:block absolute -left-48 top-1/2 -translate-y-1/2 bg-white px-4 py-2 rounded-lg shadow-lg border border-blue-200 animate-fade-in">
            <p className="text-sm font-medium text-gray-800">Chat with us!</p>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-l-8 border-l-white transform translate-x-1"></div>
          </div>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-0 right-0 left-0 sm:left-auto sm:bottom-6 sm:right-6 sm:w-[420px] sm:max-h-[650px] h-[85vh] sm:h-auto shadow-2xl z-50 flex flex-col border-2 border-blue-200 overflow-hidden rounded-t-2xl sm:rounded-2xl">
          {/* Header with gradient and pattern */}
          <CardHeader className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white p-4 sm:p-5 border-b border-blue-400 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-20 h-20 bg-white rounded-full -translate-x-10 -translate-y-10"></div>
              <div className="absolute bottom-0 right-0 w-16 h-16 bg-white rounded-full translate-x-8 translate-y-8"></div>
            </div>

            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-white/30">
                    <Bot className="h-5 w-5 sm:h-7 sm:w-7" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div>
                  <CardTitle className="text-base sm:text-lg font-bold">INPSE Assistant</CardTitle>
                  <p className="text-xs text-blue-100 flex items-center gap-1 mt-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    Online • Here to help 24/7
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 transition-all hover:rotate-90 duration-300"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>

          {/* Messages area with subtle pattern */}
          <CardContent className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 sm:space-y-5 min-h-[300px] sm:min-h-[380px] max-h-[calc(85vh-200px)] sm:max-h-[420px] bg-gradient-to-b from-blue-50/50 via-white to-indigo-50/30">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`flex items-end gap-2 sm:gap-3 max-w-[90%] ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                  {/* Avatar with glow effect */}
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg ${
                    message.type === 'user'
                      ? 'bg-gradient-to-br from-blue-600 to-blue-800 text-white ring-2 ring-blue-300'
                      : 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white ring-2 ring-indigo-300'
                  }`}>
                    {message.type === 'bot' ? <Bot className="h-4 w-4 sm:h-5 sm:w-5" /> : <User className="h-4 w-4 sm:h-5 sm:w-5" />}
                  </div>

                  {/* Message bubble with enhanced styling */}
                  <div
                    className={`rounded-2xl p-3 sm:p-4 shadow-lg ${
                      message.type === 'user'
                        ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-md shadow-blue-200'
                        : 'bg-white text-gray-900 border-2 border-gray-100 rounded-bl-md shadow-gray-200'
                    }`}
                  >
                    <p className="text-xs sm:text-sm leading-relaxed font-medium">{message.content}</p>
                    <div className={`flex items-center gap-2 mt-2 sm:mt-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <p className={`text-[10px] sm:text-xs ${message.type === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                      {message.type === 'user' && (
                        <span className="text-[10px] sm:text-xs text-blue-100">✓</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Typing indicator with enhanced design */}
            {isTyping && (
              <div className="flex justify-start animate-fade-in">
                <div className="flex items-end gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-lg ring-2 ring-indigo-300">
                    <Bot className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="bg-white border-2 border-gray-100 rounded-2xl rounded-bl-md p-3 sm:p-4 shadow-lg shadow-gray-200">
                    <div className="flex gap-2">
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-bounce"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </CardContent>

          {/* Input area with enhanced design */}
          <div className="p-4 sm:p-5 bg-gradient-to-b from-white to-gray-50 border-t-2 border-gray-100 space-y-3 sm:space-y-4">
            <div className="flex gap-2 sm:gap-3">
              <div className="relative flex-1">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about admissions, fees..."
                  className="w-full pr-4 border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl bg-white shadow-sm transition-all text-sm"
                />
              </div>
              <Button
                onClick={handleSend}
                size="icon"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-200 transform hover:scale-105 transition-all duration-300"
              >
                <Send className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </div>

            {/* Enhanced quick action buttons */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-[10px] sm:text-xs border-2 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 rounded-lg transition-all hover:shadow-md"
                onClick={() => setInputValue('What are the admission requirements?')}
              >
                <BookOpen className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-1" />
                Admissions
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-[10px] sm:text-xs border-2 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 rounded-lg transition-all hover:shadow-md"
                onClick={() => setInputValue('What are the school fees?')}
              >
                <Banknote className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-1" />
                Fees
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-[10px] sm:text-xs border-2 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 rounded-lg transition-all hover:shadow-md"
                onClick={scheduleCallback}
              >
                <Phone className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-1" />
                Call
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};

export default Chatbot;
