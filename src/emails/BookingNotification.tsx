import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";

interface BookingNotificationProps {
  bookingId: string;
  eventType: string;
  eventDate: string;
  city: string;
  country: string;
  venue?: string;
  attendance: string;
  format: string;
  setLength: string;
  budgetAmount: number;
  budgetCurrency: string;
  included: string[];
  message?: string;
  contactName: string;
  organization?: string;
  email: string;
  phone?: string;
  preferredLanguage: string;
  referralSource?: string;
  adminUrl: string;
}

export default function BookingNotification({
  bookingId,
  eventType,
  eventDate,
  city,
  country,
  venue,
  attendance,
  format,
  setLength,
  budgetAmount,
  budgetCurrency,
  included,
  message,
  contactName,
  organization,
  email,
  phone,
  preferredLanguage,
  referralSource,
  adminUrl,
}: BookingNotificationProps) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>🎵 Nouvelle demande de booking</Heading>

          <Text style={text}>
            Une nouvelle demande de booking a été reçue. ID: <strong>{bookingId}</strong>
          </Text>

          <Section style={section}>
            <Heading as="h2" style={h2}>
              Événement
            </Heading>
            <Text style={detail}>
              <strong>Type:</strong> {eventType}
            </Text>
            <Text style={detail}>
              <strong>Date:</strong> {eventDate}
            </Text>
            <Text style={detail}>
              <strong>Lieu:</strong> {venue || "Non spécifié"}
            </Text>
            <Text style={detail}>
              <strong>Ville:</strong> {city}, {country}
            </Text>
            <Text style={detail}>
              <strong>Public attendu:</strong> {attendance}
            </Text>
          </Section>

          <Hr style={hr} />

          <Section style={section}>
            <Heading as="h2" style={h2}>
              Prestation
            </Heading>
            <Text style={detail}>
              <strong>Formule:</strong> {format}
            </Text>
            <Text style={detail}>
              <strong>Durée:</strong> {setLength} minutes
            </Text>
            <Text style={detail}>
              <strong>Budget:</strong> {budgetAmount} {budgetCurrency}
            </Text>
            {included.length > 0 && (
              <Text style={detail}>
                <strong>Inclus:</strong> {included.join(", ")}
              </Text>
            )}
            {message && (
              <>
                <Text style={detail}>
                  <strong>Message:</strong>
                </Text>
                <Text style={messageText}>{message}</Text>
              </>
            )}
          </Section>

          <Hr style={hr} />

          <Section style={section}>
            <Heading as="h2" style={h2}>
              Contact
            </Heading>
            <Text style={detail}>
              <strong>Nom:</strong> {contactName}
            </Text>
            {organization && (
              <Text style={detail}>
                <strong>Organisation:</strong> {organization}
              </Text>
            )}
            <Text style={detail}>
              <strong>Email:</strong> {email}
            </Text>
            {phone && (
              <Text style={detail}>
                <strong>Téléphone:</strong> {phone}
              </Text>
            )}
            <Text style={detail}>
              <strong>Langue préférée:</strong> {preferredLanguage}
            </Text>
            {referralSource && (
              <Text style={detail}>
                <strong>Référence:</strong> {referralSource}
              </Text>
            )}
          </Section>

          <Hr style={hr} />

          <Section style={buttonSection}>
            <Link href={adminUrl} style={button}>
              Voir dans l'admin
            </Link>
          </Section>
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
};

const h1 = {
  color: "#0a0908",
  fontSize: "24px",
  fontWeight: "600",
  lineHeight: "32px",
  padding: "0 48px",
  margin: "40px 0 24px",
};

const h2 = {
  color: "#0a0908",
  fontSize: "18px",
  fontWeight: "600",
  lineHeight: "24px",
  margin: "16px 0 8px",
};

const text = {
  color: "#525f7f",
  fontSize: "16px",
  lineHeight: "24px",
  textAlign: "left" as const,
  padding: "0 48px",
};

const section = {
  padding: "0 48px",
  marginBottom: "16px",
};

const detail = {
  color: "#525f7f",
  fontSize: "14px",
  lineHeight: "20px",
  margin: "4px 0",
};

const messageText = {
  color: "#525f7f",
  fontSize: "14px",
  lineHeight: "20px",
  padding: "12px",
  backgroundColor: "#f6f9fc",
  borderRadius: "4px",
  margin: "8px 0",
};

const hr = {
  borderColor: "#e6ebf1",
  margin: "20px 0",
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
