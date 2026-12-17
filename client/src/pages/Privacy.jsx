import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Server, EyeOff, Trash2, ShieldCheck, UserCheck, ArrowRight, BookOpen } from 'lucide-react';
import EditorialBanner from '../components/layout/EditorialBanner';
import ConfirmDialog from '../components/ui/ConfirmDialog';

const PROTECTION_STEPS = [
  {
    step: '01',
    icon: EyeOff,
    title: 'On Your Device',
    body: 'Guest reflections stay local in your browser. Turn on Off-the-Record inside any session to store nothing at all.',
  },
  {
    step: '02',
    icon: Server,
    title: 'In Session Memory',
    body: 'Active session context is encrypted with AES-256-GCM, expires automatically, and is never written to server logs.',
  },
  {
    step: '03',
    icon: Lock,
    title: 'Optional Encrypted Sync',
    body: 'Create an optional account using salted scrypt hashing, HttpOnly cookies, and encrypted SQLite backup across devices.',
  },
];

export default function Privacy({ user, onWipeAll, onDeleteAccount, sessionCount }) {
  const baseUrl = import.meta.env.BASE_URL;
  const [confirmWipeOpen, setConfirmWipeOpen] = useState(false);
  const [confirmDeleteAccountOpen, setConfirmDeleteAccountOpen] = useState(false);

  return (
    <main className="flex-1 flex flex-col">
      <EditorialBanner
        eyebrow="Privacy & Data"
        title="Built for total privacy."
        subtitle="Anonymous by default, encrypted at rest, and yours to erase in one click."
        imageSrc={`${baseUrl}images/privacy-stillness.jpg`}
        imageAlt="Warm sunlight and botanical shadows over a linen journal on stone"
      />

      {/* Section 1: 3-Column Protection Flow */}
      <section className="w-full bg-sm-bg">
        <div className="sm-shell py-10 lg:py-14">
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheck className="w-4 h-4 text-sm-primary" />
            <span className="sm-eyebrow text-sm-ink-muted">How Your Data Is Protected</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROTECTION_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="sm-card rounded-2xl p-6 flex flex-col gap-3.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-sm-primary-soft text-sm-primary">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-sm-clay">{item.step}</span>
                  </div>
                  <h2 className="font-display text-base font-semibold text-sm-ink m-0">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-sm-ink-secondary m-0">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Live Account & Data Controls */}
      <section className="w-full bg-sm-bg-subtle border-t border-sm-border flex-1">
        <div className="sm-shell py-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="sm-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center bg-sm-primary-soft text-sm-primary">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-editorial text-2xl font-normal text-sm-ink m-0 mb-1">
                  {user ? 'Account & Encrypted Sync' : 'Optional Cross-Device Sync'}
                </h2>
                <p className="text-sm text-sm-ink-secondary m-0 leading-relaxed">
                  {user
                    ? `Signed in as ${user.email}. Deleting your account erases all synced data immediately.`
                    : 'Create an optional account anytime to back up and sync reflections across devices.'}
                </p>
              </div>
            </div>

            <div className="pt-2">
              {user ? (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteAccountOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border border-sm-crisis-border bg-sm-crisis-bg text-sm-crisis-ink"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete Account</span>
                </button>
              ) : (
                <Link
                  to="/signup"
                  className="sm-btn-secondary px-5 py-2.5 text-xs no-underline"
                >
                  <span>Create Optional Account</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          <div className="sm-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-editorial text-2xl font-normal text-sm-ink m-0 mb-1">
                Stored Reflections
              </h2>
              <p className="text-sm text-sm-ink-secondary m-0 leading-relaxed">
                <strong>{sessionCount}</strong> {sessionCount === 1 ? 'entry' : 'entries'} currently
                saved {user ? 'in your encrypted journal' : 'on this device'}.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/journal" className="sm-btn-secondary px-5 py-2.5 text-xs no-underline">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Open Journal</span>
              </Link>
              <button
                type="button"
                onClick={() => setConfirmWipeOpen(true)}
                disabled={sessionCount === 0}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border border-sm-crisis-border bg-sm-crisis-bg text-sm-crisis-ink disabled:opacity-40"
              >
                <Trash2 className="w-4 h-4" />
                <span>Wipe All Data</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <ConfirmDialog
        open={confirmWipeOpen}
        tone="danger"
        title="Wipe all stored sessions?"
        description={`This permanently removes all ${sessionCount} saved journal ${
          sessionCount === 1 ? 'entry' : 'entries'
        } and clears active server session memory.`}
        confirmLabel="Wipe All Sessions"
        onConfirm={onWipeAll}
        onCancel={() => setConfirmWipeOpen(false)}
      />

      <ConfirmDialog
        open={confirmDeleteAccountOpen}
        tone="danger"
        title="Delete your SereneMind account?"
        description="This permanently deletes your account, login sessions, and all encrypted synced reflections. This cannot be undone."
        confirmLabel="Delete Account"
        onConfirm={onDeleteAccount}
        onCancel={() => setConfirmDeleteAccountOpen(false)}
      />
    </main>
  );
}
