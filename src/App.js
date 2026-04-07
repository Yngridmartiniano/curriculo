import fotoPerfil from './fotoPerfil.jpg'
import './App.css'


function App() {
  return (
    <div>
      <header>
        <h1>Olá seja bem-vindo ao meu curriculo virtual</h1>
        <img src={fotoPerfil} />
        <h2>Yngrid Martiniano</h2>
      </header>
      <main>

        <section>
          <h2>Objetivo: Deenvolvedora de Sistemas</h2>
        </section>
        <section>
          <h1>dados para contato</h1>
          <h2>Yngrid Martiniano</h2>
          <p>(43) 988368759</p>
          <p>Email: martinianoyngrid0510@gmail.com</p>
          <p>Linkedin: xxxxxx</p>
          <p>GitHub: xxxxx</p>
        </section>
        <section>
          <h1>Formação</h1>
          <div>
            <article>
              <p>Cursando ensino médio profissionalizado em Análise e Desenvolvimento de sistemas</p>
              <p>Instituição: Colégio Estadual Santa Maria Goretti</p>
              <p>Ano de conclusão: 2027</p>
            </article>
          </div>
        </section>
    
      </main >
      </div>  
  );
}

export default App;
