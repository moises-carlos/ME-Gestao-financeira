import { useState } from "react";
import { Mail, Phone, Building2 } from "lucide-react";

type FormFields = {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
};

const WHATSAPP_NUMBER = "5581992349714";

const createWhatsappMessage = ({
  name,
  email,
  company,
  phone,
  message,
}: FormFields) => {
  const details = [
    "Olá! Gostaria de saber mais sobre os serviços da M&E Gestão Financeira.",
    `Nome: ${name}`,
    `Email: ${email}`,
    `Empresa: ${company}`,
    `Telefone: ${phone}`,
  ];

  if (message.trim()) {
    details.push(`Mensagem: ${message.trim()}`);
  }

  return details.join("\n");
};

export function ContactForm() {
  const [formData, setFormData] = useState<FormFields>({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = encodeURIComponent(
      createWhatsappMessage(formData)
    );
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-card/95 backdrop-blur-sm rounded-2xl shadow-xl p-5 border border-border text-card-foreground">
      <div className="mb-3">
        <h2 className="text-2xl text-white mb-1">
          Transforme Suas Finanças
        </h2>
        <p className="text-sm text-muted-foreground">
          Preencha o formulário e descubra como podemos ajudar sua empresa a
          crescer
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="name" className="block text-foreground mb-1.5 text-sm">
            Nome Completo
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            placeholder="Seu nome"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-foreground mb-1.5 text-sm">
            <Mail className="inline-block w-4 h-4 mr-2" />
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            placeholder="seu@email.com"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-foreground mb-1.5 text-sm"
          >
            <Building2 className="inline-block w-4 h-4 mr-2" />
            Empresa
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            placeholder="Nome da empresa"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-foreground mb-1.5 text-sm">
            <Phone className="inline-block w-4 h-4 mr-2" />
            Telefone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            placeholder="(00) 00000-0000"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-foreground mb-1.5 text-sm"
          >
            Mensagem
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={2}
            className="w-full px-3 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
            placeholder="Como podemos ajudar?"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-accent text-accent-foreground py-2.5 rounded-lg hover:bg-secondary transition-colors duration-300 shadow-lg hover:shadow-xl"
        >
          Solicitar Contato
        </button>
      </form>
    </div>
  );
}
