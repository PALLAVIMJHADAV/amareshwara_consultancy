import {
  Award,
  Calculator,
  CheckCircle2,
  Clock,
  FileCheck,
  FileText,
  Landmark,
  Layers,
  MessageSquare,
  Receipt,
  Scale,
  Shield,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { FeaturePoint, ServiceItem } from "@/lib/data/site";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "FileText":
      return <FileText className={className} aria-hidden="true" />;
    case "Receipt":
      return <Receipt className={className} aria-hidden="true" />;
    case "Calculator":
      return <Calculator className={className} aria-hidden="true" />;
    case "Landmark":
      return <Landmark className={className} aria-hidden="true" />;
    case "ShieldCheck":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "Scale":
      return <Scale className={className} aria-hidden="true" />;
  }
}

export function FeatureIcon({
  name,
  className = "h-5 w-5",
}: {
  name: FeaturePoint["iconName"];
  className?: string;
}) {
  switch (name) {
    case "Award":
      return <Award className={className} aria-hidden="true" />;
    case "Clock":
      return <Clock className={className} aria-hidden="true" />;
    case "Shield":
      return <Shield className={className} aria-hidden="true" />;
    case "Users":
      return <Users className={className} aria-hidden="true" />;
    case "CheckCircle2":
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case "Layers":
      return <Layers className={className} aria-hidden="true" />;
    case "FileCheck":
      return <FileCheck className={className} aria-hidden="true" />;
    case "MessageSquare":
      return <MessageSquare className={className} aria-hidden="true" />;
  }
}
