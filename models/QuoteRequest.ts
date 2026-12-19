import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { serviceSlugs } from "@/data/services";

const QuoteRequestSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    service: { type: String, required: true, enum: serviceSlugs },
    propertyType: { type: String, required: true, enum: ["residential", "commercial"] },
    serviceAddress: { type: String, required: true, trim: true, maxlength: 200 },
    city: { type: String, required: true, trim: true, maxlength: 100 },
    zipCode: { type: String, required: true, trim: true, maxlength: 10 },
    preferredDate: { type: Date },
    projectDetails: { type: String, required: true, maxlength: 3000 },
  },
  { timestamps: true },
);

QuoteRequestSchema.index({ createdAt: -1 });
QuoteRequestSchema.index({ email: 1, createdAt: -1 });

export type QuoteRequestDoc = InferSchemaType<typeof QuoteRequestSchema>;

export const QuoteRequest: Model<QuoteRequestDoc> =
  (models.QuoteRequest as Model<QuoteRequestDoc>) || model<QuoteRequestDoc>("QuoteRequest", QuoteRequestSchema);
