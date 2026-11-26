import { motion } from "framer-motion";
import { CornerDownRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * O que você faz com o app.
 *
 * Cada par parte de uma pergunta visceral real (dinheiro, relacionamento,
 * oportunidade/valorização e esgotamento mental) e entrega o veredito claro
 * com data de início/fim e o movimento exato para fazer ou evitar.
 */
const CONVERSAS = [
  {
    pergunta:
      "Surgiu uma oportunidade de negócio ou contrato hoje. Devo assinar e colocar dinheiro agora ou esperar?",
    transito: "🚨 RISCO DE ARMADILHA FINANCEIRA · SEGURE ATÉ 12 DE DEZEMBRO · (MERCÚRIO RETRÓGRADO NA CASA 8)",
    resposta:
      "Proteja o seu caixa e não assine nada antes do dia 12. Este trânsito esconde cláusulas perigosas e faz promessas financeiras parecerem muito melhores do que realmente são. Quem fecha negócio no impulso dessa janela acaba pagando caro depois. Ganhe tempo, peça os números por escrito e só bata o martelo a partir do dia 13, quando o jogo vira a seu favor.",
  },
  {
    pergunta:
      "Sinto meu relacionamento frio e tenso. Hoje é um bom dia para chamar para uma conversa séria e resolver?",
    transito: "❤️ CURTO-CIRCUITO EMOCIONAL HOJE · ESPERE ATÉ SEXTA-FEIRA ÀS 14H · (LUA EM TENSÃO NA CASA 7)",
    resposta:
      "Não toque nessa ferida hoje. Pelas próximas 36 horas, qualquer cobrança que você fizer, mesmo tendo razão, vai soar como ataque e fazer a outra pessoa se fechar na defensiva. Se você quer ser ouvido(a) com amor e resolver de verdade, segure a conversa até sexta-feira após as 14h: Vênus abre uma janela rara de acolhimento no seu mapa e a conversa que hoje viraria briga se transforma em reconciliação.",
  },
  {
    pergunta:
      "Preciso fazer mais dinheiro entrar este mês. Qual é a hora certa de cobrar mais caro, vender ou exigir valorização?",
    transito: "💰 SUA MAIOR JANELA DE GANHO DO TRIMESTRE · ATIVA ATÉ 12 DE DEZEMBRO · (VÊNUS E JÚPITER NA CASA 2)",
    resposta:
      "Pare de pedir permissão e vá para a mesa agora. Sua porta financeira mais forte do trimestre está escancarada pelos próximos 8 dias: o seu poder de persuasão e a disposição das pessoas em dizer SIM e pagar o seu valor cheio estão no pico. Apresente sua proposta mais alta, cobre o que te devem e não dê desconto por insegurança.",
  },
  {
    pergunta:
      "Por que essa semana parece tão pesada? Estou me sentindo exausto, irritado e sentindo que minha vida travou.",
    transito: "🧠 FIM DA CULPA · ESSA PRESSÃO SAI DO SEU MAPA EM 48 HORAS · (LUA NA SUA CASA 12)",
    resposta:
      "Pare de se chicotear achando que você perdeu a capacidade ou ficou para trás. Você apenas entrou nas últimas 48 horas de fechamento do seu ciclo lunar pessoal, onde o corpo e a mente pedem pausa para recarregar. Não chute o balde e não tome decisões drásticas no cansaço de hoje: desacelere até quinta-feira sem culpa, porque na sexta sua energia física e mental volta com força total.",
  },
];

export default function BlocoPerguntas() {
  return (
    <section
      aria-label="Você pergunta e recebe direcionamento"
      className="relative isolate w-full overflow-hidden bg-background py-16 md:py-24"
    >
      <div className="relative mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="text-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-soft/80">
            Como a Bússola guia suas decisões na prática
          </p>
          <h2 className="mt-3 font-display text-[2rem] leading-[1.12] text-foreground sm:text-4xl">
            Você faz a pergunta que está tirando o seu sono.
            <br />
            <span className="text-gold">Ela te dá o dia exato de agir.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Sem termos complicados e sem respostas vagas. Veja a diferença entre decidir no escuro
            e olhar a sua Bússola antes de dar um passo importante no dinheiro, no amor ou na
            carreira:
          </p>
        </motion.div>

        <div className="mt-11 flex flex-col gap-7 md:mt-14 md:gap-9">
          {CONVERSAS.map((c, i) => (
            <motion.div
              key={c.pergunta}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
            >
              <p
                className="pl-1 text-[19px] leading-snug sm:text-[22px]"
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  color: "var(--ds-ink)",
                }}
              >
                “{c.pergunta}”
              </p>

              <div className="mt-3 flex items-start gap-3 pl-1 sm:pl-7">
                <CornerDownRight
                  className="mt-4 h-4 w-4 shrink-0"
                  style={{ color: "var(--ds-ink-muted)" }}
                  aria-hidden="true"
                />
                <div className="ds-vidro flex-1 p-5 sm:p-6">
                  <span
                    className="block text-[11px] font-bold uppercase tracking-[0.11em]"
                    style={{ color: "var(--ds-amber)" }}
                  >
                    {c.transito}
                  </span>
                  <p className="mt-2.5 text-[15.5px] leading-relaxed text-foreground/90 sm:text-base">
                    {c.resposta}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className="mx-auto mt-12 max-w-lg text-center text-[16px] leading-relaxed text-foreground sm:text-lg"
        >
          Toda resposta vem com o veredito prático e com a data exata em que aquela janela abre ou
          acaba.{" "}
          <span className="text-gold">
            É isso que protege o seu bolso, salva seus relacionamentos e coloca você no comando do
            seu dia.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
