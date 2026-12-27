import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const imageStyle = { maxWidth: '100%', height: 'auto' };

const ProjectSingle = (props) => {
    return (
        <motion.div
            className="h-full" // Garante que o motion div ocupe a altura da grid
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, delay: 1 }}
            transition={{
                ease: 'easeInOut',
                duration: 0.7,
                delay: 0.15,
            }}
        >
            <Link
                href="/projects/[id]"
                as={'/projects/' + props.id}
                aria-label="Single Project"
                passHref
                className="h-full flex" // Faz o Link comportar-se como flex
            >
                {/* 
                   ADICIONADO: 'flex flex-col h-full' no card principal.
                   Isso obriga o card a esticar verticalmente.
                */}
                <div className="flex flex-col h-full w-full rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark overflow-hidden">
                    
                    {/* Container da Imagem com altura fixa e crop */}
                    <div className="relative h-64 w-full"> 
                        <Image
                            src={props.img}
                            alt={props.title}
                            layout="fill" // Usa preenchimento relativo ao container pai
                            objectFit="cover" // Garante que a foto cubra o espaço sem deformar
                            className="rounded-t-xl"
                        />
                    </div>

                    {/* 
                       Container do Texto com 'flex-grow'. 
                       Isso empurra o conteúdo para baixo e alinha todos os cards.
                    */}
                    <div className="text-center px-4 py-6 flex-grow flex flex-col justify-center">
                        <p className="font-general-medium text-xl md:text-2xl text-ternary-dark dark:text-ternary-light mb-2 line-clamp-2">
                            {props.title}
                        </p>
                        <span className="text-lg text-ternary-dark dark:text-ternary-light">
                            {props.category}
                        </span>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};
export default ProjectSingle;
