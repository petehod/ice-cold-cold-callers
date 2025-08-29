"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { CallOutcome } from "@/lib/db";

const OUTCOMES: CallOutcome[] = [
  "NoAnswer",
  "Voicemail",
  "GatekeeperNoPass",
  "GatekeeperPass",
  "SpokeToDM",
  "MeetingBooked",
  "CallbackScheduled",
  "NotInterested",
  "WrongNumber",
];

const OUTCOME_LABELS: Record<CallOutcome, string> = {
  NoAnswer: "No Answer",
  Voicemail: "Left Voicemail",
  GatekeeperNoPass: "Gatekeeper - No Pass",
  GatekeeperPass: "Gatekeeper - Passed",
  SpokeToDM: "Spoke to Decision Maker",
  MeetingBooked: "Meeting Booked",
  CallbackScheduled: "Callback Scheduled",
  NotInterested: "Not Interested",
  WrongNumber: "Wrong Number",
};

export default function LogCallForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    company: "",
    contactName: "",
    hitGatekeeper: false,
    passedGatekeeper: false,
    spokeToDecisionMaker: false,
    bookedMeeting: false,
    leftVoicemail: false,
    outcome: "" as CallOutcome | "",
    notes: "",
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.outcome) {
      toast("Please select an outcome", {
        description: "You must choose a call outcome to continue.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/calls", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // Reset form
        setFormData({
          company: "",
          contactName: "",
          hitGatekeeper: false,
          passedGatekeeper: false,
          spokeToDecisionMaker: false,
          bookedMeeting: false,
          leftVoicemail: false,
          outcome: "",
          notes: "",
        });
        toast("Call logged successfully!", {
          description: "Your cold call has been recorded in the system.",
        });
      } else {
        const error = await response.json();
        toast("Error logging call", {
          description: error.error,
        });
      }
    } catch (error) {
      console.error("Error logging call:", error);
      toast("Error logging call", {
        description: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">
          Log Cold Call
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => handleInputChange("company", e.target.value)}
                placeholder="Company Name"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="contactName">Contact Name</Label>
            <Input
              id="contactName"
              value={formData.contactName}
              onChange={(e) => handleInputChange("contactName", e.target.value)}
              placeholder="Contact Person Name"
            />
          </div>

          {/* Call Details */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold">Call Details</Label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hitGatekeeper"
                  checked={formData.hitGatekeeper}
                  onCheckedChange={(checked) =>
                    handleInputChange("hitGatekeeper", checked as boolean)
                  }
                />
                <Label htmlFor="hitGatekeeper">Hit Gatekeeper</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="passedGatekeeper"
                  checked={formData.passedGatekeeper}
                  onCheckedChange={(checked) =>
                    handleInputChange("passedGatekeeper", checked as boolean)
                  }
                  disabled={!formData.hitGatekeeper}
                />
                <Label htmlFor="passedGatekeeper">Passed Gatekeeper</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="spokeToDecisionMaker"
                  checked={formData.spokeToDecisionMaker}
                  onCheckedChange={(checked) =>
                    handleInputChange(
                      "spokeToDecisionMaker",
                      checked as boolean
                    )
                  }
                />
                <Label htmlFor="spokeToDecisionMaker">
                  Spoke to Decision Maker
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="bookedMeeting"
                  checked={formData.bookedMeeting}
                  onCheckedChange={(checked) =>
                    handleInputChange("bookedMeeting", checked as boolean)
                  }
                />
                <Label htmlFor="bookedMeeting">Booked Meeting</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="leftVoicemail"
                  checked={formData.leftVoicemail}
                  onCheckedChange={(checked) =>
                    handleInputChange("leftVoicemail", checked as boolean)
                  }
                />
                <Label htmlFor="leftVoicemail">Left Voicemail</Label>
              </div>
            </div>
          </div>

          {/* Outcome */}
          <div>
            <Label htmlFor="outcome" className="text-lg font-semibold">
              Call Outcome *
            </Label>
            <select
              id="outcome"
              value={formData.outcome}
              onChange={(e) => handleInputChange("outcome", e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Select an outcome</option>
              {OUTCOMES.map((outcome) => (
                <option key={outcome} value={outcome}>
                  {OUTCOME_LABELS[outcome]}
                </option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <div>
            <Label htmlFor="notes">Notes</Label>
            <textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              placeholder="Additional notes about the call..."
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Logging Call..." : "Log Call"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
