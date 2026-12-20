#pragma once

enum class FaixaPressao {
    Ruim,
    Alerta,
    Boa
};

inline FaixaPressao classificar_pressao(float pressao_psi) {
    if (pressao_psi >= 28.0F && pressao_psi <= 36.0F)
        return FaixaPressao::Boa;

    if ((pressao_psi >= 22.0F && pressao_psi < 28.0F) ||
        (pressao_psi > 36.0F && pressao_psi <= 42.0F))
        return FaixaPressao::Alerta;

    return FaixaPressao::Ruim;
}
