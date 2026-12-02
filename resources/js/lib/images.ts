import logo from '../../images/brand/logo-completo.png';
import symbol from '../../images/brand/simbolo.png';
import adv from '../../images/parceiros/adv-angola.png';
import fidelidade from '../../images/parceiros/fidelidade.png';
import global from '../../images/parceiros/global-seguros.png';
import hmc from '../../images/parceiros/hmc.png';
import mediplus from '../../images/parceiros/mediplus.png';
import nossa from '../../images/parceiros/nossa-seguros.png';
import saudeMais from '../../images/parceiros/saude-mais.png';
import tranquilidade from '../../images/parceiros/tranquilidade.png';
import trevo from '../../images/parceiros/trevo-seguros.png';
import unisaude from '../../images/parceiros/unisaude.png';

export const brand = { logo, symbol };

export interface Partner {
    name: string;
    logo: string;
}

/** Parceiros e seguradoras. Para acrescentar um, pôr o logótipo em resources/images/parceiros e listar aqui. */
export const partners: Partner[] = [
    { name: 'ADV Angola', logo: adv },
    { name: 'Saúde+', logo: saudeMais },
    { name: 'Unisaúde Seguros', logo: unisaude },
    { name: 'Mediplus', logo: mediplus },
    { name: 'Fidelidade', logo: fidelidade },
    { name: 'Nossa Seguros', logo: nossa },
    { name: 'Global Seguros', logo: global },
    { name: 'Tranquilidade', logo: tranquilidade },
    { name: 'Trevo Seguros', logo: trevo },
    { name: 'HMC — Health Management & Consulting', logo: hmc },
];
