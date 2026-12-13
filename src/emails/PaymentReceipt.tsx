import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";

interface PaymentReceiptProps {
  contactName: string;
  eventDate: string;
  city: string;
  amount: number;
  currency: string;
  paymentKind: "deposit" | "balance";
  locale: "fr" | "ht" | "en" | "es";
}

const translations = {
  fr: {
    subject: (kind: string) =>
      `Paiement reçu — ${kind === "deposit" ? "Acompte" : "Solde"}`,
    greeting: (name: string) => `Bonjour ${name},`,
    depositReceived: "Nous avons bien reçu votre acompte.",
    balanceReceived: "Nous avons bien reçu votre paiement final.",
    depositConfirm: "Votre date est maintenant confirmée !",
    balanceConfirm: "Tout est réglé. On se voit bientôt !",
    eventInfo: (date: string, city: string) =>
      `Événement : ${date} à ${city}`,
    amountPaid: "Montant payé :",
    nextSteps:
      "Nous vous recontacterons quelques jours avant l'événement pour les derniers détails.",
    thanks: "Merci de votre confiance.",
    signature: "L'équipe Guy Tyson",
  },
  ht: {
    subject: (kind: string) =>
      `Peman resevwa — ${kind === "deposit" ? "Avans" : "Rès"}`,
    greeting: (name: string) => `Bonjou ${name},`,
    depositReceived: "Nou resevwa avans ou a.",
    balanceReceived: "Nou resevwa dènye peman ou a.",
    depositConfirm: "Dat ou konfime kounye a!",
    balanceConfirm: "Tout bagay peye. N ap wè talè!",
    eventInfo: (date: string, city: string) =>
      `Evènman : ${date} nan ${city}`,
    amountPaid: "Montan peye :",
    nextSteps:
      "N ap kontakte w kèk jou anvan evènman an pou dènye detay yo.",
    thanks: "Mèsi pou konfyans ou.",
    signature: "Ekip Guy Tyson",
  },
  en: {
    subject: (kind: string) =>
      `Payment received — ${kind === "deposit" ? "Deposit" : "Balance"}`,
    greeting: (name: string) => `Hello ${name},`,
    depositReceived: "We received your deposit.",
    balanceReceived: "We received your final payment.",
    depositConfirm: "Your date is now confirmed!",
    balanceConfirm: "All set. See you soon!",
    eventInfo: (date: string, city: string) => `Event: ${date} in ${city}`,
    amountPaid: "Amount paid:",
    nextSteps:
      "We'll reach out a few days before the event for final details.",
    thanks: "Thank you for your trust.",
    signature: "The Guy Tyson team",
  },
  es: {
    subject: (kind: string) =>
      `Pago recibido — ${kind === "deposit" ? "Anticipo" : "Saldo"}`,
    greeting: (name: string) => `Hola ${name},`,
    depositReceived: "Recibimos tu anticipo.",
    balanceReceived: "Recibimos tu pago final.",
    depositConfirm: "¡Tu fecha está confirmada!",
    balanceConfirm: "¡Todo listo. Nos vemos pronto!",
    eventInfo: (date: string, city: string) => `Evento: ${date} en ${city}`,
    amountPaid: "Monto pagado:",
    nextSteps:
      "Te contactaremos unos días antes del evento para los últimos detalles.",
    thanks: "Gracias por tu confianza.",
    signature: "El equipo de Guy Tyson",
  },
};

export default function PaymentReceipt({
  contactName,
  eventDate,
  city,
  amount,
  currency,
  paymentKind,
  locale,
}: PaymentReceiptProps) {
  const t = translations[locale];

  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>✓ Guy Tyson</Heading>

          <Text style={text}>{t.greeting(contactName)}</Text>

          <Text style={text}>
            {paymentKind === "deposit"
              ? t.depositReceived
              : t.balanceReceived}
          </Text>

          <Section style={successBox}>
            <Text style={successText}>
              {paymentKind === "deposit" ? t.depositConfirm : t.balanceConfirm}
            </Text>
          </Section>

          <Section style={infoBox}>
            <Text style={infoText}>{t.eventInfo(eventDate, city)}</Text>
          </Section>

          <Section style={detailsBox}>
            <Text style={detailLabel}>{t.amountPaid}</Text>
            <Text style={detailValue}>
              {amount.toFixed(2)} {currency}
            </Text>
          </Section>

          {paymentKind === "deposit" && <Text style={text}>{t.nextSteps}</Text>}

          <Text style={text}>{t.thanks}</Text>

          <Text style={signature}>{t.signature}</Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
  maxWidth: "560px",
};

const h1 = {
  color: "#0a0908",
  fontSize: "24px",
  fontWeight: "600",
  lineHeight: "32px",
  padding: "0 48px",
  margin: "40px 0 24px",
  textAlign: "center" as const,
};

const text = {
  color: "#525f7f",
  fontSize: "16px",
  lineHeight: "24px",
  padding: "0 48px",
  margin: "16px 0",
};

const successBox = {
  backgroundColor: "#d4f4dd",
  padding: "16px 48px",
  margin: "24px 0",
  borderLeft: "4px solid #22c55e",
};

const successText = {
  color: "#0a0908",
  fontSize: "18px",
  fontWeight: "600",
  lineHeight: "24px",
  margin: "0",
};

const infoBox = {
  backgroundColor: "#f6f9fc",
  padding: "16px 48px",
  margin: "24px 0",
  borderLeft: "4px solid #d4a24c",
};

const infoText = {
  color: "#0a0908",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "0",
};

const detailsBox = {
  padding: "0 48px",
  margin: "24px 0",
};

const detailLabel = {
  color: "#525f7f",
  fontSize: "14px",
  margin: "12px 0 4px",
};

const detailValue = {
  color: "#0a0908",
  fontSize: "24px",
  fontWeight: "600",
  margin: "0 0 12px",
};

const signature = {
  color: "#525f7f",
  fontSize: "16px",
  lineHeight: "24px",
  padding: "0 48px",
  margin: "32px 0 0",
  fontWeight: "600",
};
