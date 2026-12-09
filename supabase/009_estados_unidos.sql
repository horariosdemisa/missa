-- 009: Estados Unidos. El país de cada iglesia se deduce del estado elegido
-- (los nombres de los estados no se repiten entre México y Estados Unidos).
-- No cambia ninguna función pública: la página sigue enviando solo el estado.

create or replace function public._pais_de_estado(p_estado text)
returns text language sql immutable set search_path = public as $$
  select case when trim(coalesce(p_estado, '')) in ('Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Carolina del Norte', 'Carolina del Sur', 'Colorado', 'Connecticut', 'Dakota del Norte', 'Dakota del Sur', 'Delaware', 'Florida', 'Georgia', 'Hawái', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Luisiana', 'Maine', 'Maryland', 'Massachusetts', 'Míchigan', 'Minnesota', 'Misisipi', 'Misuri', 'Montana', 'Nebraska', 'Nevada', 'Nueva Jersey', 'Nueva York', 'Nuevo Hampshire', 'Nuevo México', 'Ohio', 'Oklahoma', 'Oregón', 'Pensilvania', 'Rhode Island', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Virginia Occidental', 'Washington', 'Washington D. C.', 'Wisconsin', 'Wyoming', 'Puerto Rico')
              then 'Estados Unidos' else 'México' end;
$$;

create or replace function public._iglesias_pais()
returns trigger language plpgsql set search_path = public as $$
begin
  new.pais := public._pais_de_estado(new.estado);
  return new;
end $$;

create or replace trigger iglesias_pais
before insert or update of estado on public.iglesias
for each row execute function public._iglesias_pais();

-- Corrige las iglesias que ya existan
update public.iglesias set pais = public._pais_de_estado(estado)
 where pais is distinct from public._pais_de_estado(estado);

create index if not exists iglesias_pais_idx on public.iglesias (pais);
revoke all on function public._pais_de_estado(text) from public, anon, authenticated;
revoke all on function public._iglesias_pais() from public, anon, authenticated;
