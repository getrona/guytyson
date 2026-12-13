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

interface BookingConfirmationProps {
  contactName: string;
  eventDate: string;
  city: string;
  locale: "fr" | "ht" | "en" | "es";
}

const translations = {
  fr: {
    subject: "Demande de booking reçue",
    greeting: (name: string) => `Bonjour ${name},`,
    thanks: "Merci pour votre demande de booking pour Guy Tyson.",
    received: (date: string, city: string) =>
      `Nous avons bien reçu votre demande pour le ${date} à ${city}.`,
    nextSteps:
      "Notre équipe examine votre demande et vous répondra sous 48 heures avec une proposition.",
    contact:
      "Si vous avez des questions, n'hésitez pas à nous écrire ou à nous appeler sur WhatsApp.",
    signature: "L'équipe Guy Tyson",
  },
  ht: {
    subject: "Nou resevwa demann booking ou a",
    greeting: (name: string) => `Bonjou ${name},`,
    thanks: "Mèsi pou demann booking ou a pou Guy Tyson.",
    received: (date: string, city: string) =>
      `Nou resevwa demann ou a pou ${date} nan ${city}.`,
    nextSteps:
      "Ekip nou an ap egzamine demann ou a epi n ap reponn ou nan 48 è ak yon pwopozisyon.",
    contact:
      "Si w gen kesyon, pa ezite ekri nou oswa rele nou sou WhatsApp.",
    signature: "Ekip Guy Tyson",
  },
  en: {
    subject: "Booking request received",
    greeting: (name: string) => `Hello ${name},`,
    thanks: "Thank you for your booking request for Guy Tyson.",
    received: (date: string, city: string) =>
      `We received your request for ${date} in ${city}.`,
    nextSteps:
      "Our team is reviewing your request and will reply within 48 hours with a proposal.",
    contact:
      "If you have any questions, feel free to email us or reach out on WhatsApp.",
    signature: "The Guy Tyson team",
  },
  es: {
    subject: "Solicitud de contratación recibida",
    greeting: (name: string) => `Hola ${name},`,
    thanks: "Gracias por tu solicitud de contratación para Guy Tyson.",
    received: (date: string, city: string) =>
      `Recibimos tu solicitud para el ${date} en ${city}.`,
    nextSteps:
      "Nuestro equipo está revisando tu solicitud y te responderá en 48 horas con una propuesta.",
    contact:
      "Si tienes preguntas, no dudes en escribirnos o contactarnos por WhatsApp.",
    signature: "El equipo de Guy Tyson",
  },
};

export default function BookingConfirmation({
  contactName,
  eventDate,
  city,
  locale,
}: BookingConfirmationProps) {
  const t = translations[locale];

  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>🎵 Guy Tyson</Heading>

          <Text style={text}>{t.greeting(contactName)}</Text>

          <Text style={text}>{t.thanks}</Text>

          <Section style={infoBox}>
            <Text style={infoText}>{t.received(eventDate, city)}</Text>
          </Section>

          <Text style={text}>{t.nextSteps}</Text>

          <Text style={text}>{t.contact}</Text>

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

const signature = {
  color: "#525f7f",
  fontSize: "16px",
  lineHeight: "24px",
  padding: "0 48px",
  margin: "32px 0 0",
  fontWeight: "600",
};
