import { permanentRedirect } from "next/navigation"

export default function GlobalTradeRedirect() {
  permanentRedirect("/capabilities")
}
