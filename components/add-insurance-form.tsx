"use client"

import * as React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"

interface AddInsuranceFormProps {
  userId: string
}

export function AddInsuranceForm({ userId }: AddInsuranceFormProps) {
  const router = useRouter()
  const supabase = createClient()

  const [formData, setFormData] = useState({
    providerName: "",
    policyNumber: "",
    groupNumber: "",
    coverageAmount: "",
    deductible: "",
    copay: "",
    startDate: "",
    endDate: "",
    isActive: true,
    notes: "",
  })

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const { error } = await supabase.from("insurance_policies").insert({
        patient_id: userId,

        provider_name: formData.providerName,
        policy_number: formData.policyNumber,
        group_number: formData.groupNumber || null,

        coverage_amount: Number(formData.coverageAmount),
        deductible: Number(formData.deductible),
        copay: Number(formData.copay),

        coverage_type: "medical", // ✅ REQUIRED BY DB

        valid_from: formData.startDate,   // ✅ Start Date
        valid_until: formData.endDate,    // ✅ End Date / Valid Until

        is_active: formData.isActive,
        notes: formData.notes || null,
      })

      if (error) throw error

      router.push("/patient/insurance")
    } catch (err: any) {
      setError(err.message || "Failed to add insurance policy")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Provider */}
          <div className="grid gap-2">
            <Label>Insurance Provider *</Label>
            <Input
              required
              value={formData.providerName}
              onChange={(e) =>
                setFormData({ ...formData, providerName: e.target.value })
              }
            />
          </div>

          {/* Policy + Group */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Policy Number *</Label>
              <Input
                required
                value={formData.policyNumber}
                onChange={(e) =>
                  setFormData({ ...formData, policyNumber: e.target.value })
                }
              />
            </div>

            <div className="grid gap-2">
              <Label>Group Number</Label>
              <Input
                value={formData.groupNumber}
                onChange={(e) =>
                  setFormData({ ...formData, groupNumber: e.target.value })
                }
              />
            </div>
          </div>

          {/* Coverage */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="grid gap-2">
              <Label>Coverage Amount *</Label>
              <Input
                type="number"
                required
                value={formData.coverageAmount}
                onChange={(e) =>
                  setFormData({ ...formData, coverageAmount: e.target.value })
                }
              />
            </div>

            <div className="grid gap-2">
              <Label>Deductible *</Label>
              <Input
                type="number"
                required
                value={formData.deductible}
                onChange={(e) =>
                  setFormData({ ...formData, deductible: e.target.value })
                }
              />
            </div>

            <div className="grid gap-2">
              <Label>Copay *</Label>
              <Input
                type="number"
                required
                value={formData.copay}
                onChange={(e) =>
                  setFormData({ ...formData, copay: e.target.value })
                }
              />
            </div>
          </div>

          {/* Dates */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Start Date *</Label>
              <Input
                type="date"
                required
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
              />
            </div>

            <div className="grid gap-2">
              <Label>End Date *</Label>
              <Input
                type="date"
                required
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
              />
            </div>
          </div>

          {/* Active */}
          <div className="flex items-center gap-2">
            <Switch
              checked={formData.isActive}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, isActive: checked })
              }
            />
            <Label>Policy is currently active</Label>
          </div>

          {/* Notes */}
          <div className="grid gap-2">
            <Label>Additional Notes</Label>
            <Textarea
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex gap-3">
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? "Adding..." : "Add Insurance Policy"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
