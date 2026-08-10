import { createFileRoute } from '@tanstack/react-router'
import { useLang } from '~/lib/i18n'

export const Route = createFileRoute('/privacy')({
  component: PrivacyPage,
})

function PrivacyPage() {
  const { t, lang } = useLang()
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">{t('Politique de confidentialité', 'سياسة الخصوصية')}</h1>
      <div className="prose">
        <p>{t('Cette page décrit notre politique de confidentialité.', 'تصف هذه الصفحة سياسة الخصوصية الخاصة بنا.')}</p>
      </div>
    </div>
  )
}
