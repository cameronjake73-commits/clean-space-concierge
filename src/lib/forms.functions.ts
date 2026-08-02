import { createServerFn } from "@tanstack/react-start";
import { applicationSchema, enquirySchema } from "./forms";
import { buildHtml, sendMail, stamp } from "./email.server";

export const sendEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    const { date, time } = stamp();
    await sendMail({
      subject: "New Booking Request",
      replyTo: data.email,
      html: buildHtml("New Booking Request", [
        ["Name", data.name],
        ["Email", data.email],
        ["Phone", data.phone],
        ["Property address", data.address || undefined],
        ["Service requested", data.service || undefined],
        ["Preferred day", data.when || undefined],
        ["Message", data.message || undefined],
        ["Date submitted", date],
        ["Time submitted", time],
      ]),
    });
    return { ok: true as const };
  });

export const sendApplication = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => applicationSchema.parse(data))
  .handler(async ({ data }) => {
    const { date, time } = stamp();
    await sendMail({
      subject: "New Cleaner Application",
      replyTo: data.email,
      html: buildHtml("New Cleaner Application", [
        ["Full name", data.name],
        ["Email", data.email],
        ["Phone", data.phone],
        ["Location", data.area],
        ["Experience", data.experience],
        ["Availability", data.availability],
        ["Driving licence", data.drivingLicence || undefined],
        ["Own vehicle", data.ownVehicle || undefined],
        ["Additional notes", data.notes || undefined],
        ["Date submitted", date],
        ["Time submitted", time],
      ]),
    });
    return { ok: true as const };
  });
