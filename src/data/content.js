import ligacao from '../assets/img/artigo-ligacao.webp'
import libras from '../assets/img/artigo-libras.webp'
import reuniao from '../assets/img/artigo-reuniao.webp'

export const heroLines = [
  { text: 'Oi! Tô saindo agora, chego em dez minutinhos.' },
  { text: 'Quer que eu leve pão?' },
  { text: 'Deixa, eu já tô na fila da padaria mesmo.' },
]

export const places = [
  ['bi-hospital', 'Consulta médica'],
  ['bi-building', 'Reunião de condomínio'],
  ['bi-telephone', 'Ligação da avó'],
  ['bi-headset', 'SAC da operadora'],
  ['bi-mortarboard', 'Aula em sala cheia'],
  ['bi-briefcase', 'Entrevista de emprego'],
  ['bi-cup-hot', 'Mesa de bar barulhenta'],
]

export const relayPhrases = [
  'Que horas a gente se vê?',
  'Amor, acabou o café',
  'Sua consulta é às nove',
  'Tá me ouvindo?',
  'Parabéns, a vaga é sua!',
  'Sobe que eu já abri',
  'Liga pra sua mãe',
]

export const callTabs = [
  {
    id: 'legenda',
    icon: 'bi-badge-cc',
    title: 'Leia enquanto a pessoa fala',
    text: 'A legenda aparece palavra por palavra, no ritmo da conversa. Sem esperar a frase acabar.',
  },
  {
    id: 'numero',
    icon: 'bi-telephone',
    title: 'Continue com o seu número',
    text: 'Ninguém precisa salvar um contato novo. Quem liga para você nem percebe a diferença.',
  },
  {
    id: 'resposta',
    icon: 'bi-keyboard',
    title: 'Responda falando ou digitando',
    text: 'Se preferir não usar a voz, escreva. O Til lê em voz alta para o outro lado.',
  },
  {
    id: 'ajuste',
    icon: 'bi-type',
    title: 'Deixe a letra do seu jeito',
    text: 'Tamanho, contraste e cor da legenda. Experimente no celular ao lado.',
  },
  {
    id: 'salvas',
    icon: 'bi-bookmark',
    title: 'Volte ao que foi dito',
    text: 'As conversas ficam guardadas só no seu aparelho, e você apaga quando quiser.',
  },
]

export const features = [
  ['bi-soundwave', 'Escolha a voz que fala por você', 'Grave, aguda, rápida ou calma, para quando você digitar.'],
  ['bi-lightning-charge', 'Respostas prontas', '“Pode repetir?” e “já te ligo” a um toque de distância.'],
  ['bi-emoji-smile', 'O que não é palavra também conta', 'Risos, pausas e suspiros aparecem marcados na legenda.'],
  ['bi-translate', 'Muda de idioma no meio da frase', 'Português, inglês e espanhol, com detecção automática.'],
  ['bi-shield-x', 'Bloqueio de telemarketing', 'Você lê o motivo da ligação antes de decidir atender.'],
  ['bi-earbuds', 'Conversa com o seu aparelho auditivo', 'Som no aparelho e texto na tela, ao mesmo tempo.'],
  ['bi-person-lines-fill', 'Sabe quem está falando', 'Em ligação com mais gente, cada pessoa tem a sua cor.'],
]

export const snippets = [
  [
    ['Vó, cheguei bem. Tá um frio aqui que você não acredita.', 'bi-telephone', 'Ligação da Bia'],
    ['O resultado saiu e está tudo normal, pode ficar tranquila.', 'bi-hospital', 'Retorno do laboratório'],
    ['Abre a porta que eu esqueci a chave de novo.', 'bi-telephone', 'Ligação do Caio'],
    ['A entrega vai atrasar meia hora, tudo bem para o senhor?', 'bi-truck', 'Motoboy'],
    ['Então fechou: sábado, meio-dia, e você leva a sobremesa.', 'bi-people', 'Almoço em família'],
  ],
  [
    ['Gostamos muito da sua entrevista. Você pode começar na segunda?', 'bi-briefcase', 'RH'],
    ['Pai, é menino!', 'bi-telephone', 'Ligação da Nanda'],
    ['O elevador volta a funcionar amanhã às oito.', 'bi-building', 'Síndico'],
    ['Repete comigo: dois comprimidos depois do jantar.', 'bi-capsule', 'Farmácia'],
    ['Segura aí que eu vou colocar o seu irmão na conversa.', 'bi-people', 'Chamada em grupo'],
  ],
]

export const groupTalk = [
  { who: 'Léo', tone: 'a', text: 'Olha esse pôr do sol, gente.' },
  { who: 'Duda', tone: 'b', text: 'Ninguém tira foto, vamos só olhar.' },
  { who: 'Cris', tone: 'c', text: 'Tarde demais, já tirei doze.' },
]

export const articles = [
  {
    id: 'ligacao',
    image: ligacao,
    alt: 'Homem de fones de ouvido gesticula durante uma ligação',
    tag: 'Ligações',
    time: '2 min de leitura',
    title: 'Como ligar para uma pessoa surda sem deixar ninguém sem graça',
    excerpt: 'Quem usa legenda lê o que você fala. Três ajustes pequenos mudam a conversa inteira.',
    body: [
      'Uma ligação legendada tem um ritmo próprio. O texto leva um instante para aparecer, e a pessoa do outro lado precisa de mais um para ler. Se houver um silêncio curto, ele é só isso: alguém lendo.',
      'Fale no seu tom normal. Gritar distorce o som e piora a transcrição, e falar sílaba por sílaba confunde o reconhecimento, que espera frases de verdade.',
      'Diga nomes, números e endereços com calma e peça confirmação. “Rua das Palmeiras, 48” é o tipo de coisa que vale repetir, com legenda ou sem.',
      'E avise quando mudar de assunto. Em uma conversa presencial o corpo entrega a virada. No telefone, uma frase como “agora, sobre sábado” faz esse papel.',
    ],
  },
  {
    id: 'libras',
    image: libras,
    alt: 'Mulher de camiseta cinza olha para cima, pensativa, com a mão no queixo',
    tag: 'Libras',
    time: '2 min de leitura',
    title: 'Quatro coisas que quase todo mundo erra sobre Libras',
    excerpt: 'Não é mímica, não é universal e não é português feito com as mãos.',
    body: [
      'Libras é uma língua, com gramática própria. A ordem das palavras muda, a expressão do rosto tem função gramatical e traduzir palavra por palavra do português raramente funciona.',
      'Ela também não é universal. Os Estados Unidos usam a ASL, Portugal usa a LGP, e quem sabe uma não entende automaticamente a outra.',
      'No Brasil, a Lei 10.436, de 2002, reconheceu a Libras como meio legal de comunicação e expressão.',
      'Por fim, nem toda pessoa surda usa Libras. Há quem faça leitura labial, quem prefira texto, quem use aparelho ou implante, e quem misture tudo. Na dúvida, pergunte como a pessoa prefere conversar.',
    ],
  },
  {
    id: 'reuniao',
    image: reuniao,
    alt: 'Pessoa lê mensagens no celular durante um evento',
    tag: 'Trabalho',
    time: '2 min de leitura',
    title: 'Reunião barulhenta: como não perder metade do que foi decidido',
    excerpt: 'Seis pessoas falando ao mesmo tempo derrubam qualquer ouvido e qualquer legenda.',
    body: [
      'Nenhuma tecnologia separa bem seis vozes sobrepostas. O que resolve é combinado: uma pessoa fala por vez, e quem for falar diz o nome antes.',
      'Deixe o celular perto de quem mais fala, longe do ventilador e fora de cima do teclado. A distância até o microfone pesa mais do que a qualidade dele.',
      'Peça a pauta por escrito. Saber que o assunto é orçamento ajuda a entender uma frase cortada no meio.',
      'Feche com um resumo em voz alta: o que ficou decidido, quem faz e até quando. Todo mundo sai com a mesma versão, inclusive quem ouviu tudo.',
    ],
  },
]

export const questions = [
  ['O que é o Til?', 'Um aplicativo que escreve na tela o que a outra pessoa está dizendo. Funciona em ligações e em conversas ao vivo, com o celular em cima da mesa.'],
  ['Para quem ele foi pensado?', 'Para pessoas surdas, para quem tem perda auditiva e para quem está em um lugar barulhento. Se ler ajuda, o Til serve.'],
  ['Quanto custa?', 'Nada. Legendas de chamada e transcrição ao vivo são gratuitas e não têm anúncio.'],
  ['Preciso trocar de número?', 'Não. Você mantém o seu e escolhe quais ligações quer legendar.'],
  ['Alguém lê as minhas conversas?', 'Não. As transcrições ficam guardadas no seu aparelho. Se você apagar, elas somem.'],
  ['Funciona sem internet?', 'A transcrição ao vivo funciona depois de baixar o pacote de português. As ligações precisam de conexão.'],
  ['E quando a legenda erra?', 'Palavras com baixa confiança aparecem sublinhadas. Toque nelas para pedir que a pessoa repita só aquele trecho.'],
]

export const products = [
  ['bi-telephone-fill', 'Legendas de chamada', '#chamadas'],
  ['bi-chat-square-text-fill', 'Transcrição ao vivo', '#ao-vivo'],
  ['bi-book-half', 'Conversas', '#conversas'],
  ['bi-question-circle-fill', 'Dúvidas', '#duvidas'],
]

export const author = {
  name: 'Alexandre de Souza',
  github: 'https://github.com/AlexandreSouzaDev',
  linkedin: 'https://www.linkedin.com/in/alexandresouzadev07',
  portfolio: 'https://alexandresouzadev.github.io/portfolio/',
}
