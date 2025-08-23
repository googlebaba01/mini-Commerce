import { ExternalLink } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-background/95 backdrop-blur">
      <div className="container px-4 py-8 max-w-screen-xl">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>Designed and Developed by</span>
            <a
              href="https://www.linkedin.com/in/gajendra-kumar-nagar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium flex items-center space-x-1"
            >
              <span>Gajendra Nagar</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2024 Mini E-Commerce. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}