import { createFileRoute } from '@tanstack/react-router'
import { useLang } from '~/lib/i18n'

export const Route = createFileRoute('/terms')({
  component: TermsPage,
})

function TermsPage() {
  const { t } = useLang()
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">{t('Conditions d\'utilisation', 'شروط الاستخدام')}</h1>
      <div className="prose">
        <p>{t('Cette page décrit nos conditions d\'utilisation.', 'تصف هذه الصفحة شروط استخدامنا.')}</p>
      </div>
    </div>
  )
}
