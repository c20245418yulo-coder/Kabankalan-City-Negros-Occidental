import { Resend } from "resend";

export const prerender = false;

const MAX_NAME_LENGTH = 80;
const MAX_SUBJECT_LENGTH = 120;
const MAX_MESSAGE_LENGTH = 1500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RESPONSE_HEADERS = { "Content-Type": "application/json; charset=utf-8" };

function jsonResponse(status, body) {
	return new Response(JSON.stringify(body), {
		status,
		headers: RESPONSE_HEADERS,
	});
}

function getText(value) {
	return typeof value === "string" ? value.trim() : "";
}

export async function POST({ request }) {
	const contentType = request.headers.get("content-type") ?? "";
	let payload;

	try {
		if (contentType.includes("application/json")) {
			payload = await request.json();
		} else if (
			contentType.includes("multipart/form-data") ||
			contentType.includes("application/x-www-form-urlencoded")
		) {
			payload = Object.fromEntries(await (await request.formData()).entries());
		} else {
			return jsonResponse(415, { ok: false, error: "Unsupported form submission." });
		}
	} catch {
		return jsonResponse(400, { ok: false, error: "Please submit a valid form." });
	}

	if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
		return jsonResponse(400, { ok: false, error: "Please submit a valid form." });
	}

	if (getText(payload.website)) {
		return jsonResponse(400, { ok: false, error: "Invalid form submission." });
	}

	const name = getText(payload.name);
	const email = getText(payload.email);
	const subject = getText(payload.subject);
	const message = getText(payload.message);

	if (!name || !email || !subject || !message) {
		return jsonResponse(400, { ok: false, error: "Please complete all required fields." });
	}

	if (name.length > MAX_NAME_LENGTH || subject.length > MAX_SUBJECT_LENGTH) {
		return jsonResponse(400, { ok: false, error: "One or more fields are too long." });
	}

	if (!EMAIL_PATTERN.test(email) || email.length > 254) {
		return jsonResponse(400, { ok: false, error: "Enter a valid email address." });
	}

	if (message.length < 10 || message.length > MAX_MESSAGE_LENGTH) {
		return jsonResponse(400, {
			ok: false,
			error: `Your message must be between 10 and ${MAX_MESSAGE_LENGTH} characters.`,
		});
	}

	const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = import.meta.env;
	if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
		return jsonResponse(503, {
			ok: false,
			error: "The email service is not configured. Please try again later.",
		});
	}

	const resend = new Resend(RESEND_API_KEY);
	const dateReceived = new Intl.DateTimeFormat("en-PH", {
		dateStyle: "full",
		timeStyle: "long",
		timeZone: "Asia/Manila",
	}).format(new Date());

	try {
		const { data, error } = await resend.emails.send({
			from: CONTACT_FROM_EMAIL,
			to: CONTACT_TO_EMAIL,
			replyTo: email,
			subject: "New Tourism Inquiry - Kabankalan City Website",
			text: [
				`Visitor Name: ${name}`,
				`Visitor Email: ${email}`,
				`Subject: ${subject}`,
				"",
				"Message:",
				message,
				"",
				`Date Received: ${dateReceived}`,
			].join("\n"),
		});

		if (error || !data?.id) {
			console.error(
				"Resend did not accept a tourism inquiry.",
				error?.name ?? "MissingMessageId",
			);
			return jsonResponse(502, {
				ok: false,
				error: "Your inquiry could not be sent. Please try again later.",
			});
		}
	} catch (error) {
		console.error(
			"Resend request failed.",
			error instanceof Error ? error.name : "UnknownError",
		);
		return jsonResponse(502, {
			ok: false,
			error: "Your inquiry could not be sent. Please try again later.",
		});
	}

	return jsonResponse(200, { ok: true });
}
