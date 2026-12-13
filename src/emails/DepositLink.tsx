import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";

interface DepositLinkProps {
  contactName: string;
  eventDate: string;
  city: string;
  agreedFee: number;
  currency: string;
  depositAmount: number;
  paymentUrl: string;
  locale: "fr" | "ht" | "en" | "es";
}

const translations = {
  fr: {
    subject: "Votre lien de paiement — Guy Tyson",
    greeting: (name: string) => `Bonjour ${name},`,
    intro: "Merci d'avoir réservé Guy Tyson pour votre événement.",
    eventInfo: (date: string, city: string) =>
      `Événement : ${date} à ${city}`,
    agreedFee: "Cachet convenu :",
    depositNow: "Acompte (50 %) à régler maintenant :",
    balanceLater: "Solde (50 %) à régler plus tard :",
    payButton: "Payer l'acompte",
    expiryNote:
      "Ce lien expire dans 7 jours. L'acompte confirme définitivement votre date.",
    questions: "Des questions ? Répondez à cet e-mail ou appelez-nous.",
    signature: "L'équipe Guy Tyson",
  },
  ht: {
    subject: "Lyen peman ou a — Guy Tyson",
    greeting: (name: string) => `Bonjou ${name},`,
    intro: "Mèsi paske w rezève Guy Tyson pou evènman w lan.",
    eventInfo: (date: string, city: string) =>
      `Evènman : ${date} nan ${city}`,
    agreedFee: "Kachè nou dakò a :",
    depositNow: "Avans (50 %) pou peye kounye a :",
    balanceLater: "Rès la (50 %) pou peye pita :",
    payButton: "Peye avans lan",
    expiryNote:
      "Lyen sa a ekspiwe nan 7 jou. Avans lan konfime dat ou definitivman.",
    questions: "Gen kesyon ? Reponn imel sa a oswa rele nou.",
    signature: "Ekip Guy Tyson",
  },
  en: {
    subject: "Your payment link — Guy Tyson",
    greeting: (name: string) => `Hello ${name},`,
    intro: "Thank you for booking Guy Tyson for your event.",
    eventInfo: (date: string, city: string) =>
      `Event: ${date} in ${city}`,
    agreedFee: "Agreed fee:",
    depositNow: "Deposit (50%) due now:",
    balanceLater: "Balance (50%) due later:",
    payButton: "Pay deposit",
    expiryNote:
      "This link expires in 7 days. The deposit confirms your date.",
    questions: "Questions? Reply to this email or call us.",
    signature: "The Guy Tyson team",
  },
  es: {
    subject: "Tu enlace de pago — Guy Tyson",
    greeting: (name: string) => `Hola ${name},`,
    intro: "Gracias por reservar a Guy Tyson para tu evento.",
    eventInfo: (date: string, city: string) =>
      `Evento: ${date} en ${city}`,
    agreedFee: "Honorario acordado:",
    depositNow: "Anticipo (50%) a pagar ahora:",
    balanceLater: "Saldo (50%) a pagar después:",
    payButton: "Pagar anticipo",
    expiryNote:
      "Este enlace expira en 7 días. El anticipo confirma tu fecha.",
    questions: "¿Preguntas? Responde a este correo o llámanos.",
    signature: "El equipo de Guy Tyson",
  },
};

export default function DepositLink({
  contactName,
  eventDate,
  city,
  agreedFee,
  currency,
  depositAmount,
  paymentUrl,
  locale,
}: DepositLinkProps) {
  const t = translations[locale];
  const balanceAmount = agreedFee - depositAmount;

  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>🎵 Guy Tyson</Heading>

          <Text style={text}>{t.greeting(contactName)}</Text>

          <Text style={text}>{t.intro}</Text>

          <Section style={infoBox}>
            <Text style={infoText}>{t.eventInfo(eventDate, city)}</Text>
          </Section>

          <Section style={detailsBox}>
            <Text style={detailLabel}>{t.agreedFee}</Text>
            <Text style={detailValue}>
              {agreedFee.toFixed(2)} {currency}
            </Text>

            <Text style={detailLabel}>{t.depositNow}</Text>
            <Text style={detailValue}>
              {depositAmount.toFixed(2)} {currency}
            </Text>

            <Text style={detailLabel}>{t.balanceLater}</Text>
            <Text style={detailValue}>
              {balanceAmount.toFixed(2)} {currency}
            </Text>
          </Section>

          <Section style={buttonSection}>
            <Button href={paymentUrl} style={button}>
              {t.payButton}
            </Button>
          </Section>

          <Text style={noteText}>{t.expiryNote}</Text>

          <Text style={text}>{t.questions}</Text>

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

const buttonSection = {
  padding: "24px 48px",
  textAlign: "center" as const,
};

const button = {
  backgroundColor: "#d4a24c",
  borderRadius: "0",
  color: "#0a0908",
  fontSize: "14px",
  fontWeight: "600",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  padding: "12px 32px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.12em",
};

const noteText = {
  color: "#8898aa",
  fontSize: "14px",
  padding: "0 48px",
  margin: "16px 0",
};

const signature = {
  color: "#525f7f",
  fontSize: "16px",
  lineHeight: "24px",
  padding: "0 48px",
  margin: "32px 0 0",
  fontWeight: "600",
};
