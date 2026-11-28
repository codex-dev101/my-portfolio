
.theme-toggle {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 11px 7px 8px;
    color: var(--text-primary);
    background: var(--bg-card);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-full);
    font-size: 0.73rem;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    transition: background-color var(--transition-fast), border-color var(--transition-fast), transform var(--transition-fast);
}

.theme-toggle:hover {
    background: var(--surface-hover);
    border-color: var(--border-hover);
    transform: translateY(-1px);
}

.theme-toggle > i {
    color: var(--accent-primary);
    font-size: 0.95rem;
}

.theme-toggle-track {
    width: 29px;
    height: 16px;
    padding: 2px;
    display: inline-flex;
    align-items: center;
    background: var(--surface-strong);
    border-radius: var(--radius-full);
}

.theme-toggle-track span {
    width: 12px;
    height: 12px;
    display: block;
    background: var(--accent-primary);
    border-radius: 50%;
    transition: transform var(--transition-fast);
}

:root[data-theme="dark"] .theme-toggle-track span {
    transform: translateX(13px);
}

.nav-toggle {
    display: none;
    width: 42px;
    height: 42px;
    align-items: center;
    justify-content: center;
    color: var(--text-primary);
    background: var(--bg-card);
    border: 1px solid var(--border-subtle);
    border-radius: 50%;
    font-size: 1.15rem;
    cursor: pointer;
}