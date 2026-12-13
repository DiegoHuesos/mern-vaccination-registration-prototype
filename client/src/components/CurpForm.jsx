export default function CurpForm({ history }) {
  function handleSubmit(event) {
    event.preventDefault();
    history.push("/datos");
  }

    return (
        <div className="curp-div">
            <div className="curp-container">
                <div className="local-header">
                    <p className="text-local-header">Tengo 60 años cumplidos y me quiero vacunar</p>
                </div>

                <div className="local-body">
                    <form className="curp-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input  type="text" placeholder="Introducir CURP"
                                required
                                className="form-control"
                            />
                        </div>
                        <div className="form-group">
                            <input type="submit" value="Confirmar CURP" className="btn btn-primary"/>
                        </div>
                        <div>
                            <a target='_blank' rel="noopener noreferrer" href="https://www.gob.mx/curp/">¿No conoces tu CURP?</a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
  );
}