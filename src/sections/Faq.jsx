import { questions } from '../data/content'

export default function Faq() {
  return (
    <section className="sheet faq" id="duvidas">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-3"><h2>Dúvidas</h2></div>
          <div className="col-lg-9">
            <div className="accordion" id="perguntas">
              {questions.map(([question, answer], i) => (
                <div className="accordion-item" key={question}>
                  <h3 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#resposta-${i}`} aria-expanded="false" aria-controls={`resposta-${i}`}>
                      {question}
                    </button>
                  </h3>
                  <div id={`resposta-${i}`} className="accordion-collapse collapse" data-bs-parent="#perguntas">
                    <div className="accordion-body">{answer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
