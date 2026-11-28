// import {
//   AlertTriangle, ArrowRight, ArrowUpRight, Bot, Building2, CheckCheck, ChevronDown, CircleAlert, CircleCheck, CircleDashed,
//   Clock, Cpu, FileCheck2, FileQuestion, Globe, Handshake, HardHat, Landmark, LayoutGrid, Lightbulb, Mail, MapPin, Menu,
//   MessagesSquare, Network, Search, ShieldCheck, Sparkles, TrendingUp, Trophy, User, Users, X, Zap,
// } from 'lucide-react'

// const map = {
//   AlertTriangle, ArrowRight, ArrowUpRight, Bot, Building2, CheckCheck, ChevronDown, CircleAlert, CircleCheck, CircleDashed,
//   Clock, Cpu, FileCheck2, FileQuestion, Globe, Handshake, HardHat, Landmark, LayoutGrid, Lightbulb, Mail, MapPin, Menu,
//   MessagesSquare, Network, Search, ShieldCheck, Sparkles, TrendingUp, Trophy, User, Users, X, Zap,
// }

// export default function Ico({ name, size = 18, ...rest }) {
//   const C = map[name] || Sparkles
//   return <C size={size} aria-hidden="true" {...rest} />
// }


import {
  AlertTriangle, ArrowRight, ArrowUpRight, Bot, Building2, CheckCheck, ChevronDown, ChevronLeft, ChevronRight, CircleAlert, CircleCheck, CircleDashed,
  Clock, Cpu, FileCheck2, FileQuestion, Globe, Handshake, HardHat, Landmark, LayoutGrid, Lightbulb, Mail, MapPin, Menu,
  MessagesSquare, Network, Search, ShieldCheck, Sparkles, TrendingUp, Trophy, User, Users, X, Zap,
} from 'lucide-react'

const map = {
  AlertTriangle, ArrowRight, ArrowUpRight, Bot, Building2, CheckCheck, ChevronDown, ChevronLeft, ChevronRight, CircleAlert, CircleCheck, CircleDashed,
  Clock, Cpu, FileCheck2, FileQuestion, Globe, Handshake, HardHat, Landmark, LayoutGrid, Lightbulb, Mail, MapPin, Menu,
  MessagesSquare, Network, Search, ShieldCheck, Sparkles, TrendingUp, Trophy, User, Users, X, Zap,
}

export default function Ico({ name, size = 18, ...rest }) {
  const C = map[name] || Sparkles
  return <C size={size} aria-hidden="true" {...rest} />
}
