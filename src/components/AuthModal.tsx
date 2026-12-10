import { useState } from 'react';
import { X, Mail, Phone, Lock, User, ArrowRight, CheckCircle2, Shield, KeyRound } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (name: string) => void;
}

type AuthMethod = 'email' | 'phone' | null;
type AuthStep = 'select' | 'form' | 'success' | 'recover' | 'recoverSuccess';
type RecoveryMethod = 'email' | 'sms';

const secureTips = [
  'Включите двухфакторную авторизацию (пароль + SMS-код)',
  'Используйте уникальные сложные пароли длиной 12+ символов',
  'Никогда не передавайте проверочные коды третьим лицам',
  'Проверяйте адресную строку: https://yamaster.ru',
];

export function AuthModal({ onClose, onLogin }: AuthModalProps) {
  const [step, setStep] = useState<AuthStep>('select');
  const [method, setMethod] = useState<AuthMethod>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [recoveryMethod, setRecoveryMethod] = useState<RecoveryMethod>('email');
  const [recoveryContact, setRecoveryContact] = useState('');
  const [recoveryInfo, setRecoveryInfo] = useState('');

  const handleSocialLogin = (provider: string) => {
    const names: Record<string, string> = {
      google: 'Пользователь Google',
      vk: 'Пользователь ВК',
      yandex: 'Пользователь Яндекс',
      telegram: 'Пользователь Telegram',
      ok: 'Пользователь OK',
    };
    onLogin(names[provider] || 'Пользователь');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setStep('success');
    setTimeout(() => onLogin(name.trim()), 1500);
  };

  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryContact.trim()) return;
    const channel = recoveryMethod === 'email' ? 'e-mail' : 'SMS';
    setRecoveryInfo(`Инструкции отправлены на ${channel}: ${recoveryContact}`);
    setStep('recoverSuccess');
  };

  const SecurityCard = () => (
    <div className="mt-6 rounded-2xl bg-[#f5f5f7] border border-gray-100 p-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-[#1d1d1f] mb-2">
        <Shield className="w-4 h-4 text-[#0071e3]" />
        Безопасность и конфиденциальность
      </div>
      <p className="text-xs text-[#86868b] mb-3">
        Все данные шифруются, пароли хранятся в виде хэшей, подозрительные входы блокируются автоматически.
      </p>
      <ul className="space-y-1">
        {secureTips.map((tip) => (
          <li key={tip} className="flex items-start gap-2 text-xs text-[#1d1d1f]/70">
            <span className="mt-0.5 text-[#0071e3]">•</span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  let content: React.ReactNode;

  if (step === 'success') {
    content = (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <p className="text-lg font-bold mb-1">Привет, {name}!</p>
        <p className="text-sm text-[#86868b]">Сейчас мы вас перенаправим...</p>
      </div>
    );
  } else if (step === 'recover') {
    content = (
      <>
        <button
          onClick={() => setStep('select')}
          className="inline-flex items-center gap-1 text-sm text-[#0071e3] mb-4 hover:underline"
        >
          <ArrowRight className="w-3 h-3 rotate-180" />
          Назад к входу
        </button>

        <form onSubmit={handleRecoverySubmit} className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-[#1d1d1f] mb-1">Восстановление доступа</p>
            <p className="text-xs text-[#86868b]">Выберите удобный способ и получите ссылку для сброса пароля</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {([
              { value: 'email' as RecoveryMethod, label: 'Через e-mail', helper: 'Письмо со ссылкой' },
              { value: 'sms' as RecoveryMethod, label: 'Через SMS', helper: 'Код на телефон' },
            ]).map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => { setRecoveryMethod(option.value); setRecoveryContact(''); }}
                className={`rounded-2xl border px-3 py-3 text-sm font-medium transition-colors ${
                  recoveryMethod === option.value
                    ? 'border-[#0071e3] bg-[#0071e3]/10 text-[#0071e3]'
                    : 'border-gray-200 text-[#1d1d1f]/70 hover:border-[#0071e3]/40'
                }`}
              >
                {option.label}
                <span className="block text-[10px] text-[#86868b]">{option.helper}</span>
              </button>
            ))}
          </div>

          <div>
            <label className="text-xs font-medium text-[#86868b] mb-1 block">
              {recoveryMethod === 'email' ? 'E-mail для связи' : 'Телефон'}
            </label>
            <div className="relative">
              {recoveryMethod === 'email' ? (
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868b]" />
              ) : (
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868b]" />
              )}
              <input
                type={recoveryMethod === 'email' ? 'email' : 'tel'}
                placeholder={recoveryMethod === 'email' ? 'example@mail.ru' : '+7 (999) 123-45-67'}
                value={recoveryContact}
                onChange={(e) => setRecoveryContact(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#f5f5f7] border border-transparent text-sm focus:outline-none focus:border-[#0071e3] focus:bg-white transition-all"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#f5f5f7] p-4 text-xs text-[#86868b]">
            <p>
              Мы отправим одноразовую ссылку для сброса пароля. Она будет активна 15 минут. Убедитесь, что у вас есть доступ к выбранному каналу.
            </p>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#0071e3] text-white rounded-xl py-3.5 text-sm font-medium hover:bg-[#0077ED] transition-all"
          >
            Восстановить доступ
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
        <SecurityCard />
      </>
    );
  } else if (step === 'recoverSuccess') {
    content = (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-[#0071e3]/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-[#0071e3]" />
        </div>
        <p className="text-lg font-bold mb-2">Запрос принят</p>
        <p className="text-sm text-[#86868b] mb-4">{recoveryInfo}</p>
        <p className="text-xs text-[#86868b] mb-4">Если письмо или SMS не пришло, проверьте «Спам» или запросите код повторно через 5 минут.</p>
        <button
          onClick={() => setStep('select')}
          className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-6 py-3 text-sm font-medium text-white"
        >
          Вернуться ко входу
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  } else if (step === 'select') {
    content = (
      <>
        <div className="space-y-3 mb-6">
          <SocialButton label="Войти через ВКонтакте" color="#0077FF" onClick={() => handleSocialLogin('vk')} short="VK" />
          <SocialButton label="Войти через Google" color="#EA4335" onClick={() => handleSocialLogin('google')} short="G" gradient />
          <SocialButton label="Войти через Яндекс" color="#FC3F1D" onClick={() => handleSocialLogin('yandex')} short="Я" />
          <SocialButton label="Войти через Telegram" color="#26A5E4" onClick={() => handleSocialLogin('telegram')} icon={<TelegramIcon />} />
          <SocialButton label="Войти через Одноклассники" color="#EE8208" onClick={() => handleSocialLogin('ok')} short="OK" />
        </div>

        <Divider label="или" />

        <div className="grid grid-cols-2 gap-3">
          <SwitchButton label="По почте" icon={<Mail className="w-4 h-4 text-[#0071e3]" />} onClick={() => { setMethod('email'); setStep('form'); }} />
          <SwitchButton label="По телефону" icon={<Phone className="w-4 h-4 text-[#0071e3]" />} onClick={() => { setMethod('phone'); setStep('form'); }} />
        </div>

        <button onClick={() => setStep('recover')} className="mt-4 w-full text-center text-xs font-medium text-[#0071e3] hover:underline">
          Забыли пароль?
        </button>
        <SecurityCard />
      </>
    );
  } else {
    content = (
      <>
        <button
          onClick={() => setStep('select')}
          className="inline-flex items-center gap-1 text-sm text-[#0071e3] mb-4 hover:underline"
        >
          <ArrowRight className="w-3 h-3 rotate-180" />
          Ко всем способам входа
        </button>

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField icon={<User className="w-4 h-4 text-[#86868b]" />} placeholder="Иван Иванов" value={name} onChange={(v) => setName(v)} label="Ваше имя" required />
          {method === 'email' ? (
            <InputField icon={<Mail className="w-4 h-4 text-[#86868b]" />} placeholder="example@mail.ru" value={email} onChange={(v) => setEmail(v)} label="E-mail" type="email" required />
          ) : (
            <InputField icon={<Phone className="w-4 h-4 text-[#86868b]" />} placeholder="+7 (999) 123-45-67" value={phone} onChange={(v) => setPhone(v)} label="Телефон" type="tel" required />
          )}
          <InputField icon={<Lock className="w-4 h-4 text-[#86868b]" />} placeholder="Минимум 6 символов" value={password} onChange={(v) => setPassword(v)} label="Пароль" type="password" required minLength={6} />

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-[#86868b]">
              <input type="checkbox" className="rounded accent-[#0071e3]" defaultChecked />
              Запомнить устройство
            </label>
            <button type="button" onClick={() => setStep('recover')} className="text-[#0071e3] hover:underline">
              Забыли пароль?
            </button>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#0071e3] text-white rounded-xl py-3.5 text-sm font-medium hover:bg-[#0077ED] transition-all shadow-lg shadow-[#0071e3]/25"
          >
            Войти
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
        <SecurityCard />
      </>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-scale-in">
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors z-10">
          <X className="w-4 h-4" />
        </button>

        <div className="bg-gradient-to-br from-[#0071e3] to-[#00c7ff] px-6 py-8 text-white text-center">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center mx-auto mb-4">
            {step === 'recoverSuccess' ? <KeyRound className="w-7 h-7" /> : <User className="w-7 h-7" />}
          </div>
          <h2 className="text-xl font-bold">
            {step === 'success' ? 'Добро пожаловать!' : step === 'recoverSuccess' ? 'Восстановление отправлено' : 'Войти в аккаунт'}
          </h2>
          <p className="text-sm text-white/80 mt-1">
            {step === 'success'
              ? 'Вы успешно авторизованы'
              : step === 'recoverSuccess'
                ? 'Мы защитили ваш аккаунт'
                : 'Авторизуйтесь, чтобы оставлять комментарии и публиковать статьи'}
          </p>
        </div>

        <div className="p-6">
          {content}
          {step !== 'success' && step !== 'recoverSuccess' && (
            <p className="text-center text-[10px] text-[#86868b] mt-4 leading-relaxed">
              Авторизуясь, вы соглашаетесь с{' '}
              <a href="#" className="text-[#0071e3] hover:underline">политикой конфиденциальности</a>{' '}
              и{' '}
              <a href="#" className="text-[#0071e3] hover:underline">пользовательским соглашением</a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function SocialButton({ label, color, onClick, short, icon, gradient }: {
  label: string;
  color: string;
  onClick: () => void;
  short?: string;
  icon?: React.ReactNode;
  gradient?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl border border-gray-200 hover:border-transparent transition-all group"
      style={{ boxShadow: `inset 0 0 0 1px ${color}20` }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
        style={{
          background: gradient
            ? 'linear-gradient(45deg, #4285F4, #EA4335, #FBBC05, #34A853)'
            : color,
        }}
      >
        {icon || short || label[0]}
      </div>
      <span className="text-sm font-medium group-hover:text-[#0071e3] transition-colors">{label}</span>
      <ArrowRight className="w-4 h-4 ml-auto text-[#86868b] group-hover:text-[#0071e3] group-hover:translate-x-1 transition-all" />
    </button>
  );
}

function SwitchButton({ label, icon, onClick }: { label: string; icon: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#f5f5f7] text-sm font-medium hover:bg-gray-200 transition-colors"
    >
      {icon}
      {label}
    </button>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-gray-200" />
      </div>
      <div className="relative flex justify-center">
        <span className="bg-white px-4 text-xs text-[#86868b]">{label}</span>
      </div>
    </div>
  );
}

interface InputFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  icon: React.ReactNode;
  label: string;
  onChange: (value: string) => void;
}

function InputField({ icon, label, onChange, ...props }: InputFieldProps) {
  return (
    <div>
      <label className="text-xs font-medium text-[#86868b] mb-1 block">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2">{icon}</span>
        <input
          {...props}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#f5f5f7] border border-transparent text-sm focus:outline-none focus:border-[#0071e3] focus:bg-white transition-all"
        />
      </div>
    </div>
  );
}

function TelegramIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.03-1.99 1.27-5.62 3.72-.53.36-1.01.54-1.44.53-.47-.01-1.38-.27-2.06-.49-.83-.27-1.49-.42-1.43-.88.03-.24.37-.49 1.02-.75 3.99-1.73 6.65-2.87 7.97-3.44 3.79-1.58 4.58-1.86 5.09-1.87.11 0 .37.03.54.17.14.12.18.28.2.45-.01.06.01.24 0 .38z"/></svg>
  );
}
