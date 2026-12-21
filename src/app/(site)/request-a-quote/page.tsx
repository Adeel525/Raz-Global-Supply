import { permanentRedirect } from "next/navigation"

export default function QuoteRedirect() {
  permanentRedirect("/contact")
}
