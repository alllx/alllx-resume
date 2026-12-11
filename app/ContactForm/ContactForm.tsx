import { Activity, startTransition, useActionState, useState, ViewTransition } from 'react';
import { Link } from 'react-router';

type ContactFormState = {
  error: string | null;
  submission: {
    topic: string;
    email: string;
    message: string;
  } | null;
};

export function ContactForm() {
  const [displayFormDataToggle, setDisplayFormDataToggle] = useState(false);
  const [state, submitAction, isPending] = useActionState<ContactFormState, FormData>(
    async (_previousState, formData) => {
      await new Promise((resolve) => {
        setTimeout(() => {
          resolve(undefined);
        }, 1000);
      });

      if (formData.get('topic') === 'error') {
        return { error: 'An error occurred', submission: null };
      }

      startTransition(() => {
        setDisplayFormDataToggle(true);
      });

      function getFormDataString(formData: FormData, key: string) {
        const value = formData.get(key);
        return typeof value === 'string' ? value : '';
      }

      return {
        error: null,
        submission: {
          topic: getFormDataString(formData, 'topic'),
          email: getFormDataString(formData, 'email'),
          message: getFormDataString(formData, 'message'),
        },
      };
    },
    { error: null, submission: null },
  );

  function returnToForm() {
    startTransition(() => {
      setDisplayFormDataToggle(false);
    });
  }

  return (
    <main className="flex w-full min-w-0 items-center justify-center">
      <ViewTransition>
        {state.submission && displayFormDataToggle && (
          <section
            aria-live="polite"
            className="w-full max-w-md space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
          >
            <h1 className="text-2xl font-semibold text-gray-950 dark:text-white">Message sent</h1>
            <div>
              <p className="whitespace-pre-wrap text-gray-900 dark:text-gray-100 mb-1">
                <b>Topic:</b> <i>{state.submission.topic}</i>
              </p>
              <p className="whitespace-pre-wrap text-gray-900 dark:text-gray-100 mb-1">
                <b>Email:</b> <i>{state.submission.email}</i>
              </p>
              <p className="whitespace-pre-wrap text-gray-900 dark:text-gray-100 mb-1">
                <b>Message:</b> <i>{state.submission.message}</i>
              </p>
            </div>
            <nav className="flex gap-4 mt-5 justify-center">
              <button
                type="button"
                className="text-blue-600 text-sm hover:underline cursor-pointer hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                onClick={returnToForm}
              >
                Back to form
              </button>
              <Link
                to="/"
                className="text-blue-600 text-sm hover:underline hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                Home
              </Link>
            </nav>
          </section>
        )}
        <Activity mode={!state.submission || !displayFormDataToggle ? 'visible' : 'hidden'}>
          <form
            action={submitAction}
            className="w-md max-w-full min-w-0 space-y-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
          >
            <h1 className="text-2xl font-semibold text-gray-950 dark:text-white">Contact Me</h1>
            <div className="space-y-2">
              <label
                htmlFor="topic"
                className="block text-sm font-medium text-gray-900 dark:text-gray-100"
              >
                Topic
              </label>
              <input
                id="topic"
                name="topic"
                type="text"
                required
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-950 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-900 dark:text-gray-100"
              >
                Contact Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                // required
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-950 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-900 dark:text-gray-100"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                // required
                minLength={10}
                className="w-full resize-y rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-950 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
              />
            </div>
            {state.error && (
              <p
                role="alert"
                className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300"
              >
                {state.error}
              </p>
            )}
            <button
              type="submit"
              disabled={isPending}
              className="flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-blue-400 disabled:opacity-70 dark:disabled:bg-blue-800"
            >
              {isPending ? (
                <>
                  <span
                    aria-hidden="true"
                    className="mr-2 size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  />
                  <span>Sending...</span>
                </>
              ) : (
                'Send'
              )}
            </button>
          </form>
        </Activity>
      </ViewTransition>
    </main>
  );
}
