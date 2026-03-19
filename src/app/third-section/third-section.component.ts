import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr'

@Component({
  selector: 'app-third-section',
  standalone: true,
  imports: [],
  templateUrl: './third-section.component.html',
  styleUrl: './third-section.component.css'
})
export class ThirdSectionComponent {

  constructor(private toastr: ToastrService) {}

  validarCampoObligatorio(campo: HTMLInputElement | HTMLSelectElement, errorElement: HTMLElement, mensaje: string): boolean {
    if (campo.value.trim() === '') {
      errorElement.textContent = mensaje;
      return false;
    }
    errorElement.textContent = '';
    return true;
  }

  validarLongitud(campo: HTMLInputElement, errorElement: HTMLElement, min: number, max: number, mensaje: string): boolean {
    const val = campo.value.trim();
    if (val.length < min || val.length > max) {
      errorElement.textContent = mensaje;
      return false;
    }
    errorElement.textContent = '';
    return true;
  }

  validarCorreo(campo: HTMLInputElement, errorElement: HTMLElement, mensaje: string): boolean {
    const correoRegex = /^[a-zA-Z0-9._%+-]+@unicauca\.edu\.co$/;
    if (!correoRegex.test(campo.value)) {
      errorElement.textContent = mensaje;
      return false;
    }
    errorElement.textContent = '';
    return true;
  }

  validarGenero(genero: NodeListOf<HTMLInputElement>, errorElement: HTMLElement, mensaje: string): boolean {
    const seleccionado = Array.from(genero).some(r => r.checked);
    if (!seleccionado) {
      errorElement.textContent = mensaje;
      return false;
    }
    errorElement.textContent = '';
    return true;
  }

  validarContrasenas(campo1: HTMLInputElement, campo2: HTMLInputElement, errorElement: HTMLElement, mensaje: string): boolean {
    if (campo1.value.trim() === '' || campo1.value !== campo2.value) {
      errorElement.textContent = mensaje;
      return false;
    }
    errorElement.textContent = '';
    return true;
  }

  validarFormulario(): void {
    const inputTipoIdentificacion = document.getElementById('identificacionReg') as HTMLSelectElement;
    const inputIdentificacion     = document.getElementById('numeroIdentificacionReg') as HTMLInputElement;
    const inputNombres            = document.getElementById('nombresReg') as HTMLInputElement;
    const inputApellidos          = document.getElementById('apellidosReg') as HTMLInputElement;
    const inputCorreo             = document.getElementById('correoReg') as HTMLInputElement;
    const inputGenero             = document.getElementsByName('generoReg') as NodeListOf<HTMLInputElement>;
    const inputPassword           = document.getElementById('passwordReg') as HTMLInputElement;
    const inputPasswordConf       = document.getElementById('passwordConfReg') as HTMLInputElement;

    const errTipo       = document.getElementById('errorTipoIdentificacionReg') as HTMLElement;
    const errNumero     = document.getElementById('errorNumeroIdentificacionReg') as HTMLElement;
    const errNombres    = document.getElementById('errorNombresReg') as HTMLElement;
    const errApellidos  = document.getElementById('errorApellidosReg') as HTMLElement;
    const errCorreo     = document.getElementById('errorCorreoReg') as HTMLElement;
    const errGenero     = document.getElementById('errorGeneroReg') as HTMLElement;
    const errPassword   = document.getElementById('errorPasswordReg') as HTMLElement;

    const v1 = this.validarCampoObligatorio(inputTipoIdentificacion, errTipo, 'El tipo de identificación es obligatorio');
    const v2 = this.validarCampoObligatorio(inputIdentificacion, errNumero, 'La identificación es obligatoria');
    const v3 = this.validarLongitud(inputNombres, errNombres, 1, 20, 'El nombre debe tener entre 1 y 20 caracteres');
    const v4 = this.validarLongitud(inputApellidos, errApellidos, 1, 20, 'El apellido debe tener entre 1 y 20 caracteres');
    const v5 = this.validarCorreo(inputCorreo, errCorreo, 'El correo debe tener el dominio @unicauca.edu.co');
    const v6 = this.validarGenero(inputGenero, errGenero, 'El género es obligatorio');
    const v7 = this.validarContrasenas(inputPassword, inputPasswordConf, errPassword, 'Las contraseñas no coinciden o están vacías');

    if (v1 && v2 && v3 && v4 && v5 && v6 && v7) {
      this.toastr.success('¡Registro exitoso!', 'Éxito');
      const formulario = document.getElementById('formularioRegistro') as HTMLFormElement;
      setTimeout(() => formulario.reset(), 2000);
    } else {
      alert('Por favor, complete correctamente el formulario.');
    }
  }
}
 /*
validarCamposAlCambiarFoco():boolean {
    const campoTipoIdentificacionReg = document.getElementById('identificacionReg');
    const campoNumeroIdentificacionReg = document.getElementById('numeroIdentificacionReg');
    const campoNombresReg = document.getElementById('nombresReg');
    const campoApellidosReg = document.getElementById('apellidosReg');
    const campoCorreoReg = document.getElementById('correoReg');
    const campoGeneroReg = document.getElementsByName('generoReg');
    const campoPasswordReg = document.getElementById('passwordReg');
    const campoPasswordConfReg = document.getElementById('passwordConfReg');

    const errorTipoIdentificacionReg = document.getElementById('errorTipoIdentificacionReg');
    const errorNumeroIdentificacionReg = document.getElementById('errorNumeroIdentificacionReg');
    const errorNombresReg = document.getElementById('errorNombresReg');
    const errorApellidosReg = document.getElementById('errorApellidosReg');
    const errorCorreoReg = document.getElementById('errorCorreoReg');
    const errorGeneroReg = document.getElementById('errorGeneroReg');
    const errorPasswordReg = document.getElementById('errorPasswordReg');

    const tipoIdentificacionValidaReg = validarCampoObligatorio(
        campoTipoIdentificacionReg,
        errorTipoIdentificacionReg,
        "El tipo de identificación es obligatorio"
    );

    const numeroIdentificacionValidaReg = validarCampoObligatorio(
        campoNumeroIdentificacionReg,
        errorNumeroIdentificacionReg,
        "El número de identificación es obligatorio"
    );

    const nombresValidosReg = validarLongitud(
        campoNombresReg,
        errorNombresReg,
        1,
        20,
        "El nombre debe tener entre 1 y 20 caracteres"
    );

    const apellidosValidosReg = validarLongitud(
        campoApellidosReg,
        errorApellidosReg,
        1,
        20,
        "El apellido debe tener entre 1 y 20 caracteres"
    );

    const correoValidoReg = validarCorreo(
        campoCorreoReg,
        errorCorreoReg,
        "El correo debe tener el dominio @unicauca.edu.co"
    );

    const generoValidoReg = validarGenero(
        campoGeneroReg,
        errorGeneroReg,
        "El género es obligatorio"
    );

    const passwordValidoReg = validarContrasenas(
        campoPasswordReg,
        campoPasswordConfReg,
        errorPasswordReg,
        "Las contraseñas no coinciden"
    );

    if (
        tipoIdentificacionValidaReg &&
        numeroIdentificacionValidaReg &&
        nombresValidosReg &&
        apellidosValidosReg &&
        correoValidoReg &&
        generoValidoReg &&
        passwordValidoReg
    ) {

        mostrarMensajeExito();

        const formularioRegistroReg = document.getElementById('formularioRegistro');
        formularioRegistroReg.scrollIntoView({ behavior: "smooth", block: "start" });
        formularioRegistroReg.classList.add("was-validated");

        setTimeout(() => {
            formularioRegistroReg.reset();
        }, 2000);

        return false;

    } else {
        alert('Por favor, complete correctamente el formulario.');
        return false;
    }
}

  **/

