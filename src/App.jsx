function App() {
  return (
    <div className=" w-screen h-screen bg-gray-100">
      <nav className=" w-screen  flex items-center justify-between p-4">
        <div>
          <strong className="text-black">Carlos Gonzalez</strong>{" "}
          <span className="text-black">Ingeniero en Sistemas</span>
        </div>

        <ul className="flex space-x-6 text-black">
          <li>
            <a href="#curriculum" className="no-underline">
              Curriculum
            </a>
          </li>
          <li>|</li>
          <li>
            <a href="#proyectos" className="no-underline">
              Proyectos
            </a>
          </li>
          <li>|</li>
          <li>
            <a href="#contacto" className="no-underline">
              Contacto
            </a>
          </li>
        </ul>
      </nav>

      <main className="min-h-[calc(100vh-8rem)] bg-gray-100 flex flex-col items-center justify-start py-12">
        <div className="p-8 rounded  flex items-center gap-8">
          <img
            src="/fotoPersonal.jpg"
            alt="Foto de Carlos Gonzalez"
            className="w-80 h-80 rounded-full object-cover"
          />
          <div>
            <h1 className="text-black text-3xl font-bold mb-2">Hola</h1>
            <h2 className="text-black text-xl font-bold mb-4">Sobre mí</h2>
            <p className="text-black text-base leading-relaxed">
              Soy estudiante de Ingeniería en Sistemas (9º semestre) <br />
              y cuento con formación como Técnico en Programación. <br />
              Me gusta aprender y desarrollar soluciones con tecnología.
            </p>
          </div>
        </div>

        <div className="mt-8 flex gap-6 flex-wrap">
          <div
            className="w-80 min-h-80 p-4 rounded text-black"
            style={{ backgroundColor: "#EEA302" }}
          >
            <h3 className="font-bold mb-2">Soft Skills</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Presentación en público</li>
              <li>Empatía</li>
              <li>Resolución de conflictos</li>
              <li>Análisis de problemas</li>
              <li>Toma de decisiones</li>
              <li>Resiliencia</li>
            </ul>
          </div>

          <div className="flex gap-6">
            <div
              className="w-80 min-h-80 p-4 rounded text-black"
              style={{ backgroundColor: "#FF3B25" }}
            >
              <h3 className="font-bold mb-2">Hard Skills</h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>C++</li>
                <li>Java</li>
                <li>Python</li>
                <li>HTML</li>
                <li>CSS</li>
                <li>React</li>
                <li>Node.js</li>
                <li>MySQL</li>
                <li>SQL Server</li>
                <li>Git / GitHub / GitLab</li>
                <li>Configuración de redes locales</li>
                <li>Experiencia con Linux / Windows Server</li>
                <li>Metodologías ágiles (Scrum)</li>
              </ul>
            </div>

            <div
              className="w-80 min-h-80 p-4 rounded text-black"
              style={{ backgroundColor: "#80D8DA" }}
            >
              <h3 className="font-bold mb-2">Proyectos</h3>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-black bg-gray-100 p-6  border-t border-gray-300 border-t-[1px]">
        <div className="flex justify-around">
          <div>
            <h3 className="font-bold">Teléfono</h3>
            <p>+52-753-147-55-13</p>
          </div>
          <div>
            <h3 className="font-bold">Email</h3>
            <p>gonzalezsosacarlosalberto@gmail.com</p>
          </div>
          <div>
            <h3 className="font-bold">Sígueme</h3>
            <a className="text-black" href="https://github.com/carloXx723">
              GitHub
            </a>{" "}
            <br />
            <a
              className="text-black"
              href="https://www.instagram.com/carloxx723/"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
