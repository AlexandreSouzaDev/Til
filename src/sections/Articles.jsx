import { useState } from 'react'
import Photo from '../components/Photo'
import { articles } from '../data/content'

export default function Articles() {
  const [open, setOpen] = useState(articles[0])

  return (
    <section className="sheet articles" id="conversas">
      <div className="container">
        <h2 className="title-xl">Conversas</h2>
        <p className="lead">Leituras curtas sobre falar, ouvir e ler.</p>
        <div className="row g-3 g-lg-4">
          {articles.map((article) => (
            <div className="col-md-6 col-lg-4" key={article.id}>
              <article className="article">
                <div className="article-cover">
                  <Photo src={article.image} loading="lazy" width="800" height="600" alt={article.alt} />
                  <span>{article.tag}</span>
                </div>
                <div className="article-body">
                  <h3>
                    <button type="button" data-bs-toggle="modal" data-bs-target="#leitura" onClick={() => setOpen(article)}>
                      {article.title}
                    </button>
                  </h3>
                  <p>{article.excerpt}</p>
                  <div className="article-foot" aria-hidden="true">
                    <span>{article.time}</span>
                    <span className="article-go">Ler <i className="bi bi-arrow-right" /></span>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <div className="modal fade" id="leitura" tabIndex="-1" aria-labelledby="leitura-titulo" aria-hidden="true" data-lenis-prevent>
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <span>{open.tag}</span>
              <button type="button" className="nav-toggle" data-bs-dismiss="modal" aria-label="Fechar leitura">
                <i className="bi bi-x-lg" aria-hidden="true" />
              </button>
            </div>
            <div className="modal-body">
              <h2 id="leitura-titulo">{open.title}</h2>
              {open.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
