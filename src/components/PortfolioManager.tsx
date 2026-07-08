import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus, GripVertical, Trash2, Edit, Star, StarOff, Upload, Folder, X, Search } from 'lucide-react';

interface Project {
    id: string;
    title: string;
    description: string;
    category: string;
    imageUrl: string;
    featured: boolean;
    displayOrder: number;
}

const CATEGORIES = ["Research", "Education", "Operations", "Campaign"];

const DEFAULT_PROJECTS: Project[] = [
    {
        id: 'p1',
        title: 'Global Youth Anti-Doping Campaign',
        description: 'Multi-lingual educational campaign targeting student athletes concerning WADA prohibited substances and safe supplement check procedures.',
        category: 'Education',
        imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&auto=format&fit=crop&q=60',
        featured: true,
        displayOrder: 1
    },
    {
        id: 'p2',
        title: 'High-Velocity Mass Spectrometry Lab Upgrades',
        description: 'Procured and operationalized advanced detection hardware for rapid verification of peptide hormones and growth factor classes.',
        category: 'Research',
        imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&auto=format&fit=crop&q=60',
        featured: true,
        displayOrder: 2
    },
    {
        id: 'p3',
        title: 'TUE Queue Review Automation Portal',
        description: 'Automated workflow engine to assign submitted Therapeutic Use Exemption exemptions and notify applicants dynamically.',
        category: 'Operations',
        imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=60',
        featured: false,
        displayOrder: 3
    }
];

export default function PortfolioManager() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [filterCategory, setFilterCategory] = useState<string>('All');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    // Form inputs state
    const [formTitle, setFormTitle] = useState('');
    const [formDescription, setFormDescription] = useState('');
    const [formCategory, setFormCategory] = useState('Research');
    const [formFeatured, setFormFeatured] = useState(false);
    const [imagePreview, setImagePreview] = useState('');
    const [dragOverActive, setDragOverActive] = useState(false);

    // Load projects
    useEffect(() => {
        const saved = localStorage.getItem('portfolio_projects');
        if (saved) {
            try {
                setProjects(JSON.parse(saved));
            } catch (e) {
                setProjects(DEFAULT_PROJECTS);
            }
        } else {
            setProjects(DEFAULT_PROJECTS);
            localStorage.setItem('portfolio_projects', JSON.stringify(DEFAULT_PROJECTS));
        }
    }, []);

    // Save projects helper
    const saveProjects = (updatedProjects: Project[]) => {
        setProjects(updatedProjects);
        localStorage.setItem('portfolio_projects', JSON.stringify(updatedProjects));
    };

    // Filter projects based on current filter state
    // Note: Drag and drop is only permitted when category filter is "All" and search is empty
    const filteredProjects = projects
        .filter(proj => {
            const matchesCategory = filterCategory === 'All' || proj.category === filterCategory;
            const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                proj.category.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        })
        .sort((a, b) => a.displayOrder - b.displayOrder);

    // Handle drag and drop ordering
    const onDragEnd = (result: any) => {
        if (!result.destination) return;

        // Reordering must change the main listing directly
        const items = Array.from(projects);
        const [reorderedItem] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedItem);

        // Update ordered indexes
        const updated = items.map((item, idx) => ({
            ...item,
            displayOrder: idx + 1
        }));
        saveProjects(updated);
    };

    // Open form for creating
    const handleAddClick = () => {
        setEditingProject(null);
        setFormTitle('');
        setFormDescription('');
        setFormCategory('Research');
        setFormFeatured(false);
        setImagePreview('');
        setIsFormOpen(true);
    };

    // Open form for editing
    const handleEditClick = (project: Project) => {
        setEditingProject(project);
        setFormTitle(project.title);
        setFormDescription(project.description);
        setFormCategory(project.category);
        setFormFeatured(project.featured);
        setImagePreview(project.imageUrl);
        setIsFormOpen(true);
    };

    // Handle delete
    const handleDeleteClick = (id: string) => {
        if (confirm("Are you sure you want to delete this project?")) {
            const updated = projects.filter(p => p.id !== id).map((p, idx) => ({
                ...p,
                displayOrder: idx + 1
            }));
            saveProjects(updated);
        }
    };

    // Toggle featured state
    const handleToggleFeatured = (project: Project) => {
        const updated = projects.map(p => p.id === project.id ? { ...p, featured: !p.featured } : p);
        saveProjects(updated);
    };

    // Convert file to base64 utility
    const processImageFile = (file: File) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) processImageFile(file);
    };

    // Form submission
    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formTitle.trim()) return;

        // Fallback default image if none provided
        const finalImage = imagePreview || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=60';

        if (editingProject) {
            // Edit mode
            const updated = projects.map(p => {
                if (p.id === editingProject.id) {
                    return {
                        ...p,
                        title: formTitle,
                        description: formDescription,
                        category: formCategory,
                        imageUrl: finalImage,
                        featured: formFeatured
                    };
                }
                return p;
            });
            saveProjects(updated);
        } else {
            // Create mode
            const newProject: Project = {
                id: 'p_' + Date.now(),
                title: formTitle,
                description: formDescription,
                category: formCategory,
                imageUrl: finalImage,
                featured: formFeatured,
                displayOrder: projects.length + 1
            };
            saveProjects([...projects, newProject]);
        }

        setIsFormOpen(false);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '0 24px', textAlign: 'left' }} className="animate-fade-in">
            {/* Header Card */}
            <section className="glass-panel" style={{ padding: '24px 32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                    <div>
                        <h2 style={{ fontSize: '24px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Folder style={{ color: 'var(--color-primary)' }} />
                            Arivanantham Projects Manager
                        </h2>
                        <p style={{ fontSize: '14px', color: 'var(--color-slate-400)' }}>
                            Register, categorize, and prioritize corporate projects in the anti-doping intelligence ecosystem. Drag to re-order priority.
                        </p>
                    </div>
                    <button
                        onClick={handleAddClick}
                        className="glass-button-primary"
                        style={{
                            padding: '10px 18px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: 650,
                            borderRadius: '10px',
                            border: 'none',
                        }}
                    >
                        <Plus style={{ width: '18px', height: '18px' }} />
                        Add Node Project
                    </button>
                </div>

                {/* Filters and Search */}
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '24px', alignItems: 'center' }}>
                    <div style={{ position: 'relative', flexGrow: 1, minWidth: '240px' }}>
                        <Search style={{
                            position: 'absolute',
                            left: '14px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'var(--color-slate-400)',
                            width: '18px',
                            height: '18px'
                        }} />
                        <input
                            type="text"
                            placeholder="Find projects by description / tags..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="glass-input"
                            style={{ width: '100%', paddingLeft: '44px' }}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button
                            onClick={() => setFilterCategory('All')}
                            className={`glass-button ${filterCategory === 'All' ? 'active' : ''}`}
                            style={{ fontSize: '13px', padding: '8px 14px' }}
                        >
                            All Categories
                        </button>
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilterCategory(cat)}
                                className={`glass-button ${filterCategory === cat ? 'active' : ''}`}
                                style={{ fontSize: '13px', padding: '8px 14px' }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* List and Drag Drop Area */}
            <div className="glass-panel" style={{ padding: '24px', minHeight: '300px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignContent: 'center', borderBottom: '1px solid var(--color-slate-700)', paddingBottom: '12px', marginBottom: '16px' }}>
                    <h3 style={{ fontSize: '16px' }}>Active System Nodes ({filteredProjects.length})</h3>
                    {filterCategory === 'All' && !searchQuery ? (
                        <span style={{ fontSize: '12px', color: 'var(--color-slate-400)' }}>
                            💡 Drag grip handles vertically to re-order absolute priority order.
                        </span>
                    ) : (
                        <span style={{ fontSize: '12px', color: 'var(--color-warning)' }}>
                            ⚠️ Reset category filter to "All" to enable drag-and-drop prioritization.
                        </span>
                    )}
                </div>

                {filteredProjects.length === 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 0', gap: '16px' }}>
                        <Folder style={{ width: '48px', height: '48px', color: 'var(--color-slate-400)', opacity: 0.3 }} />
                        <p style={{ color: 'var(--color-slate-400)' }}>No active projects match the active filters.</p>
                    </div>
                ) : (
                    <DragDropContext onDragEnd={onDragEnd}>
                        <Droppable droppableId="projects-list" isDropDisabled={filterCategory !== 'All' || !!searchQuery}>
                            {(provided) => (
                                <div
                                    {...provided.droppableProps}
                                    ref={provided.innerRef}
                                    style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                                >
                                    {filteredProjects.map((project, index) => (
                                        <Draggable
                                            key={project.id}
                                            draggableId={project.id}
                                            index={index}
                                            isDragDisabled={filterCategory !== 'All' || !!searchQuery}
                                        >
                                            {(provided, snapshot) => (
                                                <div
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    style={{
                                                        ...provided.draggableProps.style,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '16px',
                                                        padding: '16px',
                                                        border: '1px solid ' + (snapshot.isDragging ? 'var(--color-primary)' : 'var(--glass-border)'),
                                                        background: snapshot.isDragging ? 'var(--glass-bg-hover)' : 'var(--glass-bg)',
                                                        borderRadius: '12px',
                                                        boxShadow: snapshot.isDragging ? '0 8px 24px rgba(37,99,235,0.15)' : 'none',
                                                        transition: 'border-color 0.2s, background-color 0.2s',
                                                    }}
                                                >
                                                    {/* Drag Handle */}
                                                    {filterCategory === 'All' && !searchQuery ? (
                                                        <div
                                                            {...provided.dragHandleProps}
                                                            style={{
                                                                cursor: 'grab',
                                                                color: 'var(--color-slate-400)',
                                                                padding: '4px',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                            }}
                                                        >
                                                            <GripVertical style={{ width: '18px', height: '18px' }} />
                                                        </div>
                                                    ) : (
                                                        <div style={{ width: '26px' }} />
                                                    )}

                                                    {/* Project Index Priority */}
                                                    <div style={{
                                                        width: '28px',
                                                        height: '28px',
                                                        borderRadius: '6px',
                                                        border: '1px solid var(--color-slate-700)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '12px',
                                                        fontFamily: 'var(--font-heading)',
                                                        fontWeight: 700,
                                                        background: 'rgba(0,0,0,0.04)'
                                                    }}>
                                                        #{project.displayOrder}
                                                    </div>

                                                    {/* Thumbnail Image */}
                                                    <img
                                                        src={project.imageUrl}
                                                        alt={project.title}
                                                        style={{
                                                            width: '60px',
                                                            height: '60px',
                                                            borderRadius: '8px',
                                                            objectFit: 'cover',
                                                            border: '1px solid var(--glass-border)',
                                                        }}
                                                    />

                                                    {/* Description details */}
                                                    <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                                            <h4 style={{ fontSize: '15px', fontWeight: 650, margin: 0 }}>
                                                                {project.title}
                                                            </h4>
                                                            <span className="glass-badge glass-badge-info" style={{ fontSize: '10px', textTransform: 'none', padding: '2px 8px' }}>
                                                                {project.category}
                                                            </span>
                                                            {project.featured && (
                                                                <span className="glass-badge glass-badge-permitted" style={{ fontSize: '10px', padding: '2px 8px', display: 'flex', alignItems: 'center', gap: '3px' }}>
                                                                    <Star style={{ width: '10px', height: '10px', fill: '#059669' }} /> Featured
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p style={{ fontSize: '13px', color: 'var(--color-slate-400)', margin: 0, lineHeight: 1.4 }}>
                                                            {project.description}
                                                        </p>
                                                    </div>

                                                    {/* Action Controls */}
                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                        <button
                                                            onClick={() => handleToggleFeatured(project)}
                                                            className="glass-button"
                                                            style={{ padding: '8px', borderRadius: '8px', cursor: 'pointer' }}
                                                            title={project.featured ? "Remove from Featured" : "Pin to Featured"}
                                                        >
                                                            {project.featured ? (
                                                                <Star style={{ width: '15px', height: '15px', color: '#eab308', fill: '#eab308' }} />
                                                            ) : (
                                                                <StarOff style={{ width: '15px', height: '15px', color: 'var(--color-slate-400)' }} />
                                                            )}
                                                        </button>
                                                        <button
                                                            onClick={() => handleEditClick(project)}
                                                            className="glass-button"
                                                            style={{ padding: '8px', borderRadius: '8px', cursor: 'pointer' }}
                                                            title="Edit Details"
                                                        >
                                                            <Edit style={{ width: '15px', height: '15px', color: 'var(--color-primary)' }} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteClick(project.id)}
                                                            className="glass-button"
                                                            style={{ padding: '8px', borderRadius: '8px', cursor: 'pointer' }}
                                                            title="Delete Project"
                                                        >
                                                            <Trash2 style={{ width: '15px', height: '15px', color: 'var(--color-rose)' }} />
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </DragDropContext>
                )}
            </div>

            {/* Create/Edit Modal Form */}
            {isFormOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                }} className="animate-fade-in">
                    <div className="glass-panel" style={{
                        width: '90%',
                        maxWidth: '520px',
                        padding: '28px',
                        boxShadow: 'var(--glass-shadow)',
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '20px',
                    }}>
                        {/* Modal Header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-slate-700)', paddingBottom: '10px' }}>
                            <h3 style={{ fontSize: '18px' }}>
                                {editingProject ? "Modify Node Project" : "Register New Node Project"}
                            </h3>
                            <button
                                onClick={() => setIsFormOpen(false)}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-slate-400)' }}
                            >
                                <X style={{ width: '20px', height: '20px' }} />
                            </button>
                        </div>

                        {/* Modal Form */}
                        <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Project Title *</label>
                                <input
                                    type="text"
                                    required
                                    value={formTitle}
                                    onChange={(e) => setFormTitle(e.target.value)}
                                    placeholder="Enter node project name..."
                                    className="glass-input"
                                    style={{ width: '100%' }}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                                <div style={{ flex: 1, minWidth: '150px' }}>
                                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Category</label>
                                    <select
                                        value={formCategory}
                                        onChange={(e) => setFormCategory(e.target.value)}
                                        className="glass-input"
                                        style={{ width: '100%', appearance: 'auto', background: 'var(--input-bg)' }}
                                    >
                                        {CATEGORIES.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '24px' }}>
                                    <input
                                        type="checkbox"
                                        id="formFeatured"
                                        checked={formFeatured}
                                        onChange={(e) => setFormFeatured(e.target.checked)}
                                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                                    />
                                    <label htmlFor="formFeatured" style={{ fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Star style={{ width: '14px', height: '14px', fill: formFeatured ? '#eab308' : 'none', color: '#eab308' }} /> Pin Featured
                                    </label>
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Description</label>
                                <textarea
                                    value={formDescription}
                                    onChange={(e) => setFormDescription(e.target.value)}
                                    placeholder="Provide details about compliance objective..."
                                    className="glass-input"
                                    style={{ width: '100%', minHeight: '80px', resize: 'vertical' }}
                                />
                            </div>

                            {/* Image Drag Zone */}
                            <div>
                                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Project Cover Banner</label>
                                <div
                                    onDragOver={(e) => { e.preventDefault(); setDragOverActive(true); }}
                                    onDragLeave={() => setDragOverActive(false)}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        setDragOverActive(false);
                                        const file = e.dataTransfer.files?.[0];
                                        if (file) processImageFile(file);
                                    }}
                                    style={{
                                        border: '2px dashed ' + (dragOverActive ? 'var(--color-primary)' : 'var(--color-slate-700)'),
                                        background: dragOverActive ? 'rgba(37,99,235,0.05)' : 'rgba(0,0,0,0.02)',
                                        borderRadius: '8px',
                                        padding: '20px',
                                        textAlign: 'center',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                    }}
                                >
                                    <input
                                        type="file"
                                        id="imageFileInput"
                                        accept="image/*"
                                        onChange={handleFileInput}
                                        style={{ display: 'none' }}
                                    />

                                    {imagePreview ? (
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                style={{ width: '120px', height: '70px', borderRadius: '4px', objectFit: 'cover' }}
                                            />
                                            <span style={{ fontSize: '12px', color: 'var(--color-primary)', textDecoration: 'underline' }} onClick={() => document.getElementById('imageFileInput')?.click()}>
                                                Change Banner
                                            </span>
                                        </div>
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--color-slate-400)' }} onClick={() => document.getElementById('imageFileInput')?.click()}>
                                            <Upload style={{ width: '28px', height: '28px', opacity: 0.6 }} />
                                            <span style={{ fontSize: '12.5px' }}>
                                                Drop cover image here, or <strong>browse files</strong>
                                            </span>
                                            <span style={{ fontSize: '10.5px', opacity: 0.7 }}>Supports PNG, JPG, WEBP (Base64 offline storage)</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Form Submit Footer */}
                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '10px' }}>
                                <button
                                    type="button"
                                    onClick={() => setIsFormOpen(false)}
                                    className="glass-button"
                                    style={{ padding: '10px 16px', fontSize: '13px' }}
                                >
                                    Exit
                                </button>
                                <button
                                    type="submit"
                                    className="glass-button-primary"
                                    style={{ padding: '10px 16px', fontSize: '13px', border: 'none', fontWeight: 650 }}
                                >
                                    {editingProject ? "Update Node" : "Publish Project"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
