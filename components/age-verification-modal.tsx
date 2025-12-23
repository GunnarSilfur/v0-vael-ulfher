"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

interface AgeVerificationModalProps {
  onVerified: () => void
  onCancel: () => void
}

export function AgeVerificationModal({ onVerified, onCancel }: AgeVerificationModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <Card className="w-full max-w-md p-8 m-4">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 p-3 rounded-full bg-destructive/10">
            <AlertCircle className="h-8 w-8 text-destructive" />
          </div>

          <h2 className="text-2xl font-serif font-bold mb-2">Age Verification Required</h2>
          <p className="text-muted-foreground mb-6">
            You must be 21 years of age or older to purchase alcoholic beverages.
          </p>

          <p className="text-sm text-muted-foreground mb-8">
            By clicking "I am 21 or older," you confirm that you meet the minimum age requirement.
          </p>

          <div className="flex flex-col gap-3 w-full">
            <Button size="lg" onClick={onVerified}>
              I am 21 or Older
            </Button>
            <Button size="lg" variant="outline" onClick={onCancel}>
              I am Under 21
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
