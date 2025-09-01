// Array para armazenar os participantes do ranking
let participants = [
    {
        id: 1,
        name: "Ana Silva",
        photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        score: 850
    },
    {
        id: 2,
        name: "Carlos Santos",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        score: 720
    },
    {
        id: 3,
        name: "Maria Oliveira",
        photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        score: 690
    },
    {
        id: 4,
        name: "João Pereira",
        photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        score: 580
    },
    {
        id: 5,
        name: "Lucia Costa",
        photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
        score: 420
    }
];

// Variável para armazenar a foto selecionada
let selectedPhotoDataUrl = null;

// Função para gerar ID único
function generateId() {
    return Date.now() + Math.random();
}

// Função para ordenar participantes por pontuação (maior para menor)
function sortParticipants() {
    participants.sort((a, b) => b.score - a.score);
}

// Função para renderizar o ranking
function renderRanking() {
    const container = document.getElementById('rankingContainer');
    
    if (participants.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>🎯 Nenhum participante ainda</h3>
                <p>Adicione pessoas ao ranking usando o formulário acima!</p>
            </div>
        `;
        return;
    }
    
    // Ordenar participantes antes de renderizar
    sortParticipants();
    
    container.innerHTML = participants.map((person, index) => {
        const rankClass = index === 0 ? 'first' : index === 1 ? 'second' : index === 2 ? 'third' : '';
        const rankEmoji = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '';
        
        return `
            <div class="person-card moving" data-id="${person.id}">
                <div class="rank-number ${rankClass}">
                    ${rankEmoji}${index + 1}
                </div>
                <img src="${person.photo}" alt="${person.name}" class="profile-photo" 
                     onerror="this.src='https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=150&h=150&fit=crop&crop=face'">
                <div class="person-info">
                    <div class="person-name">${person.name}</div>
                    <div class="person-score">${person.score} pontos</div>
                </div>
                <div class="score-buttons">
                    <button class="score-btn add" onclick="updateScore(${person.id}, 100)">
                        +100
                    </button>
                    <button class="score-btn subtract" onclick="updateScore(${person.id}, -100)">
                        -100
                    </button>
                    <button class="delete-btn" onclick="deletePerson(${person.id})" title="Remover pessoa">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Função para atualizar pontuação
function updateScore(personId, points) {
    const person = participants.find(p => p.id === personId);
    if (person) {
        person.score += points;
        // Garantir que a pontuação não seja negativa
        if (person.score < 0) {
            person.score = 0;
        }
        
        // Adicionar efeito visual de mudança
        const card = document.querySelector(`[data-id="${personId}"]`);
        if (card) {
            card.style.transform = 'scale(1.05)';
            setTimeout(() => {
                card.style.transform = 'scale(1)';
            }, 200);
        }
        
        // Renderizar novamente para atualizar a ordem
        setTimeout(() => {
            renderRanking();
        }, 300);
    }
}

// Função para converter arquivo de imagem para Data URL
function convertImageToDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            resolve(e.target.result);
        };
        reader.onerror = function(e) {
            reject(e);
        };
        reader.readAsDataURL(file);
    });
}

// Função para mostrar preview da foto selecionada
function showPhotoPreview(dataUrl) {
    const preview = document.getElementById('photoPreview');
    const previewImage = document.getElementById('previewImage');
    
    previewImage.src = dataUrl;
    preview.style.display = 'flex';
    selectedPhotoDataUrl = dataUrl;
}

// Função para remover preview da foto
function removePhotoPreview() {
    const preview = document.getElementById('photoPreview');
    const previewImage = document.getElementById('previewImage');
    const fileInput = document.getElementById('newPersonPhoto');
    
    preview.style.display = 'none';
    previewImage.src = '';
    fileInput.value = '';
    selectedPhotoDataUrl = null;
}

// Função para adicionar nova pessoa - VERSÃO CORRIGIDA
function addNewPerson() {
    console.log('Tentando adicionar nova pessoa...'); // Debug
    
    const nameInput = document.getElementById('newPersonName');
    const scoreInput = document.getElementById('newPersonScore');
    
    if (!nameInput || !scoreInput) {
        console.error('Elementos do formulário não encontrados!');
        alert('Erro: Elementos do formulário não encontrados!');
        return;
    }
    
    const name = nameInput.value.trim();
    const score = parseInt(scoreInput.value) || 0;
    
    console.log('Nome:', name, 'Pontuação:', score); // Debug
    
    if (!name) {
        alert('Por favor, digite o nome da pessoa!');
        nameInput.focus();
        return;
    }
    
    // Verificar se já existe alguém com esse nome
    if (participants.some(p => p.name.toLowerCase() === name.toLowerCase())) {
        alert('Já existe uma pessoa com esse nome no ranking!');
        nameInput.focus();
        return;
    }
    
    // Usar foto selecionada ou foto padrão
    const photo = selectedPhotoDataUrl || 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=150&h=150&fit=crop&crop=face';
    
    const newPerson = {
        id: generateId(),
        name: name,
        photo: photo,
        score: Math.max(0, score) // Garantir que não seja negativo
    };
    
    console.log('Nova pessoa criada:', newPerson); // Debug
    
    participants.push(newPerson);
    console.log('Total de participantes:', participants.length); // Debug
    
    // Limpar formulário
    nameInput.value = '';
    scoreInput.value = '0';
    removePhotoPreview();
    
    // Renderizar ranking atualizado
    renderRanking();
    
    // Mostrar feedback visual
    setTimeout(() => {
        const newCard = document.querySelector(`[data-id="${newPerson.id}"]`);
        if (newCard) {
            newCard.style.background = 'rgba(76, 175, 80, 0.1)';
            setTimeout(() => {
                newCard.style.background = 'rgba(255, 255, 255, 0.95)';
            }, 1000);
        }
    }, 100);
    
    console.log('Pessoa adicionada com sucesso!'); // Debug
}

// Função para deletar pessoa
function deletePerson(personId) {
    const person = participants.find(p => p.id === personId);
    if (person && confirm(`Tem certeza que deseja remover ${person.name} do ranking?`)) {
        participants = participants.filter(p => p.id !== personId);
        renderRanking();
    }
}

// Função para permitir adicionar pessoa com Enter
function setupFormHandlers() {
    const inputs = document.querySelectorAll('.add-form input[type="text"], .add-form input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault(); // Prevenir comportamento padrão
                addNewPerson();
            }
        });
    });
    
    // Handler para seleção de arquivo de foto
    const photoInput = document.getElementById('newPersonPhoto');
    if (photoInput) {
        photoInput.addEventListener('change', async function(e) {
            const file = e.target.files[0];
            if (file) {
                // Verificar se é uma imagem
                if (!file.type.startsWith('image/')) {
                    alert('Por favor, selecione apenas arquivos de imagem!');
                    e.target.value = '';
                    return;
                }
                
                // Verificar tamanho do arquivo (máximo 5MB)
                if (file.size > 5 * 1024 * 1024) {
                    alert('A imagem é muito grande! Por favor, selecione uma imagem menor que 5MB.');
                    e.target.value = '';
                    return;
                }
                
                try {
                    const dataUrl = await convertImageToDataUrl(file);
                    showPhotoPreview(dataUrl);
                } catch (error) {
                    console.error('Erro ao processar imagem:', error);
                    alert('Erro ao processar a imagem. Tente novamente.');
                    e.target.value = '';
                }
            }
        });
    }
    
    // Adicionar handler para o botão de adicionar pessoa
    const addButton = document.querySelector('.add-form button[onclick="addNewPerson()"]');
    if (addButton) {
        addButton.addEventListener('click', function(e) {
            e.preventDefault(); // Prevenir comportamento padrão
            addNewPerson();
        });
    }
}

// Inicializar a aplicação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Ranking de Participantes carregado!');
    
    // Verificar se todos os elementos necessários existem
    const nameInput = document.getElementById('newPersonName');
    const scoreInput = document.getElementById('newPersonScore');
    const photoInput = document.getElementById('newPersonPhoto');
    const container = document.getElementById('rankingContainer');
    
    if (!nameInput || !scoreInput || !photoInput || !container) {
        console.error('Alguns elementos HTML não foram encontrados!');
        return;
    }
    
    renderRanking();
    setupFormHandlers();
    
    // Adicionar alguns efeitos visuais extras
    const rankingContainer = document.getElementById('rankingContainer');
    rankingContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('score-btn')) {
            // Efeito de ripple nos botões
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255,255,255,0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = (e.offsetX - 10) + 'px';
            ripple.style.top = (e.offsetY - 10) + 'px';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            
            e.target.style.position = 'relative';
            e.target.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        }
    });
    
    console.log('Inicialização completa!');
});

// Tornar a função addNewPerson disponível globalmente
window.addNewPerson = addNewPerson;
window.updateScore = updateScore;
window.deletePerson = deletePerson;
window.removePhotoPreview = removePhotoPreview;

// Adicionar CSS para animação de ripple
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);