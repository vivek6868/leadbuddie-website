import { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { Section } from '@/components/ui/Section'
import { BRAND, CONTACT } from '@/lib/constants'
import { FileText, XCircle, CreditCard, Calendar } from 'lucide-react'

export const metadata: Metadata = pageMetadata({
  title: 'Cancellation & Refund Policy — LeadBuddie',
  description: 'Cancellation and refund policy for LeadBuddie subscription service.',
  path: '/refund-policy',
})

export default function RefundPolicyPage() {
  return (
    <Section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-bg-secondary">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight mb-4">Cancellation & Refund Policy</h1>
        </div>

        <div className="space-y-8">
          <div className="bg-bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-brand/10 rounded-2xl flex items-center justify-center flex-shrink-0 border border-brand/20">
                <FileText className="text-brand" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-text-primary mb-3">Overview</h2>
                <p className="text-text-secondary leading-relaxed">
                  {BRAND.name} is a subscription-based SaaS product providing WhatsApp + Instagram CRM and automation 
                  tools for businesses. Since our service is delivered instantly upon activation, we follow 
                  the policy below.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center flex-shrink-0 border border-red-500/20">
                <CreditCard className="text-red-600" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-text-primary mb-3">Refunds</h2>
                <ul className="list-disc list-inside space-y-2.5 text-text-secondary mb-4 ml-4 leading-relaxed font-medium">
                  <li>
                    We do not offer refunds for subscription payments after successful activation, except as stated
                    below for LeadBuddie Mini.
                  </li>
                  <li>Refunds are only applicable in case of duplicate payments or billing errors.</li>
                  <li>All refund requests must be emailed to{' '}
                    <a href={`mailto:${CONTACT.support}`} className="text-brand-hover hover:text-brand font-semibold underline underline-offset-2">
                      {CONTACT.support}
                    </a>{' '}
                    within 7 days.
                  </li>
                  <li>Refunds will be processed back to the original payment method within 5–7 business days.</li>
                </ul>
                <h3 className="text-lg font-bold text-text-primary mb-2">
                  LeadBuddie Mini 7-day setup-or-refund guarantee
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  If your LeadBuddie Mini (₹499/month) account is not set up and working within 7 days of your first
                  payment, we refund that ₹499 payment in full. To claim it, contact us within those 7 days. This
                  applies to the first Mini payment only.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center flex-shrink-0 border border-amber-500/20">
                <XCircle className="text-amber-600" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-text-primary mb-3">Cancellations</h2>
                <ul className="list-disc list-inside space-y-2.5 text-text-secondary mb-4 ml-4 leading-relaxed font-medium">
                  <li>You can cancel your subscription at any time from the Billing page.</li>
                  <li>Unless you choose immediate cancellation, the service remains active until the end of the paid billing cycle.</li>
                  <li>No cancellation fees apply.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center flex-shrink-0 border border-emerald-500/20">
                <Calendar className="text-emerald-600" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-text-primary mb-3">Trial Period</h2>
                <p className="text-text-secondary leading-relaxed">
                  Every new signup gets 1 month of Growth free. No payment method is required to start.
                  If you do not choose a paid plan when that month ends, your account moves to the Free plan.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-text-primary mb-4">Contact for Refunds</h2>
            <p className="text-text-secondary mb-4 leading-relaxed">
              For refund requests or questions about this policy, please contact us:
            </p>
            <ul className="list-none space-y-2.5 text-text-secondary font-medium leading-relaxed">
              <li>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${CONTACT.support}`} className="text-brand-hover hover:text-brand font-semibold underline underline-offset-2">
                  {CONTACT.support}
                </a>
              </li>
              <li>
                <strong>Support Hours:</strong> Monday–Saturday, 10am to 6pm IST
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
