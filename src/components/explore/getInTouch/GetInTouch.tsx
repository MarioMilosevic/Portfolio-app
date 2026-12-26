import { useRef } from "react";
import Swal from "sweetalert2";

const GetInTouch = () => {
  const form = useRef<HTMLFormElement | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);

    formData.append("access_key", "0dbc61d6-a278-417d-ab7a-67cb3bd5ef72");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      Swal.fire({
        title: "Success!",
        text: "Message sent successfully",
        icon: "success",
      });
      form.current?.reset();
    } else {
      Swal.fire({
        title: "Error",
        text: "Message was not sent, please try reaching over email directly",
        icon: "error",
      });
    }
  };

  const field =
    "w-full rounded-xl border border-slate-500 bg-slate-900 px-4 py-3 text-slate-50 focus:border-sky-300 focus:outline-none";

  return (
    <div className="flex flex-col gap-8 rounded-3xl border border-white/10 bg-[#172036] p-5 md:flex-row md:p-10">
      <div className="md:w-2/5">
        <h2 className="text-4xl font-extrabold text-slate-50">
          Get in <span className="text-sky-300">touch</span>
        </h2>
        <p className="mt-4 leading-relaxed">
          Have a question or want to work together? Send me a message.
        </p>
      </div>

      <form
        id="footerForm"
        ref={form}
        onSubmit={onSubmit}
        className="flex flex-1 flex-col gap-5"
      >
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Your email
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={field}
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Your message
          <textarea
            id="content"
            name="message"
            required
            rows={5}
            placeholder="Your message..."
            className={field}
          />
        </label>
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-sky-300 py-3 font-semibold text-slate-900 hover:bg-sky-200"
        >
          Send message
        </button>
      </form>
    </div>
  );
};

export default GetInTouch;
